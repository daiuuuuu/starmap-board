"""Two-browser end-to-end test for the shared board (local Node server + static frontend).

Run from the project root:  python tools/shared_smoke_test.py
The frontend is served from a separate temporary HTTP origin to exercise the same
cross-origin path used by GitHub Pages + an HTTPS tunnel endpoint.
"""
from __future__ import annotations

import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import urllib.error
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from smoke_test import chrome_path  # noqa: E402

CHECKS: list[tuple[str, bool, str]] = []
KEY = "shared-e2e-key"
SHOTS = ROOT / ".impeccable" / "review"


def check(name: str, condition: bool, detail: object = "") -> None:
    ok = bool(condition)
    CHECKS.append((name, ok, str(detail)))
    print(("PASS " if ok else "FAIL ") + name + (f" - {detail}" if detail else ""))


def free_port() -> int:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def api_request(port: int, path: str = "/api/board") -> dict:
    request = urllib.request.Request(f"http://127.0.0.1:{port}{path}", headers={"X-Board-Key": KEY})
    with urllib.request.urlopen(request, timeout=3) as response:
        return json.loads(response.read().decode("utf-8"))


def wait_health(port: int, timeout: float = 10.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=0.4).close()
            return
        except Exception:
            time.sleep(0.15)
    raise RuntimeError(f"API server on {port} did not become healthy")


class Stack:
    def __init__(self) -> None:
        self.api_port = free_port()
        self.static_port = free_port()
        self.api_dir = Path(tempfile.mkdtemp(prefix="starmap-e2e-data-"))
        self.site_dir = Path(tempfile.mkdtemp(prefix="starmap-e2e-site-"))
        for name in ("index.html", "styles.css", "app.js", "share-core.js"):
            shutil.copy2(ROOT / name, self.site_dir / name)
        shutil.copytree(ROOT / "assets", self.site_dir / "assets", dirs_exist_ok=True)
        # This is the production GitHub Pages shape: public apiBase in config.js,
        # the access key only in the shared link's #key= fragment.
        (self.site_dir / "config.js").write_text(
            f'window.STARMAP_CONFIG = {{ apiBase: "http://127.0.0.1:{self.api_port}" }};\n', encoding="utf-8"
        )
        self.api_env = os.environ.copy()
        self.api_env.update({
            "STARMAP_PORT": str(self.api_port),
            "STARMAP_DATA_DIR": str(self.api_dir),
            "STARMAP_KEY": KEY,
            "STARMAP_SEED_PATH": str(ROOT / "server" / "tests" / "fixture-board.json"),
        })
        self.api: subprocess.Popen | None = None
        self.static: subprocess.Popen | None = None
        self.api_log = open(self.api_dir / "server.log", "wb")
        self.static_log = open(self.api_dir / "static.log", "wb")
        self.start_api()
        self.static = subprocess.Popen(
            [sys.executable, "-m", "http.server", str(self.static_port), "--bind", "127.0.0.1"],
            cwd=self.site_dir, stdout=self.static_log, stderr=subprocess.STDOUT,
        )
        deadline = time.time() + 10
        while time.time() < deadline:
            try:
                urllib.request.urlopen(f"http://127.0.0.1:{self.static_port}/index.html", timeout=0.4).close()
                break
            except Exception:
                time.sleep(0.15)
        else:
            raise RuntimeError("static frontend did not start")

    @property
    def page_url(self) -> str:
        return f"http://127.0.0.1:{self.static_port}/index.html"

    @property
    def link(self) -> str:
        return f"{self.page_url}#key={KEY}"

    @property
    def view_link(self) -> str:
        return f"{self.page_url}#key={self.view_key}"

    def start_api(self) -> None:
        self.api = subprocess.Popen(
            ["node", "server/server.mjs"], cwd=ROOT, env=self.api_env,
            stdout=self.api_log, stderr=subprocess.STDOUT,
        )
        wait_health(self.api_port)
        self.view_key = (self.api_dir / "view-key.txt").read_text(encoding="utf-8").strip()

    def stop_api(self) -> None:
        if self.api and self.api.poll() is None:
            self.api.terminate()
            try:
                self.api.wait(timeout=5)
            except Exception:
                self.api.kill()
        self.api = None

    def restart_api(self) -> None:
        self.stop_api()
        self.start_api()

    def close(self) -> None:
        for process in (self.api, self.static):
            if process and process.poll() is None:
                process.terminate()
                try:
                    process.wait(timeout=5)
                except Exception:
                    process.kill()
        for handle in (self.api_log, self.static_log):
            try:
                handle.close()
            except Exception:
                pass
        shutil.rmtree(self.api_dir, ignore_errors=True)
        shutil.rmtree(self.site_dir, ignore_errors=True)


def open_page(browser, url: str, errors: list[str], label: str):
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()
    page.on("pageerror", lambda error, label=label: errors.append(f"{label} pageerror: {error}"))
    # Failed fetches are expected while we deliberately stop the server / abort a save.
    page.on("console", lambda message, label=label: errors.append(f"{label} console: {message.text}")
            if message.type == "error" and "Failed to load resource" not in message.text else None)
    page.goto(url)
    return context, page


def wait_connected(page, timeout: int = 9000) -> None:
    page.wait_for_function("document.querySelector('#sharedGate').hidden === true", timeout=timeout)


def main() -> int:
    stack = Stack()
    SHOTS.mkdir(parents=True, exist_ok=True)
    errors: list[str] = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=chrome_path(), headless=True)
            ctx_a, page_a = open_page(browser, stack.link, errors, "A")
            ctx_b, page_b = open_page(browser, stack.link, errors, "B")
            for page in (page_a, page_b):
                wait_connected(page)
            page_a.wait_for_timeout(350)

            check(
                "cross-origin GitHub-Pages-shaped frontend connects to the local API from the shared #key link",
                page_a.evaluate("location.origin") == f"http://127.0.0.1:{stack.static_port}"
                and page_a.locator("#sharedGate").is_hidden()
                and page_a.locator("#groupTitle").inner_text() == "增长实验",
                page_a.evaluate("location.href"),
            )
            check(
                "shared mode replaces local-only notices and hides the demo-reset control",
                page_a.locator("#resetDemo").is_hidden()
                and page_a.locator("#localOnlyNotice").is_hidden()
                and page_a.locator("#syncStatus").is_visible()
                and "已同步" in page_a.locator("#syncStatus").inner_text()
                and "共享看板" in page_a.locator("#footNotice").inner_text()
                and page_a.locator(".rail-demo strong").inner_text() == "共享看板"
                and page_a.evaluate("localStorage.getItem('starmap-demo-v5')") is None,
            )
            check(
                "shared mode never exposes the old browser-only board key",
                page_a.evaluate("!Object.keys(localStorage).includes('starmap-demo-v5')")
                and set(page_a.evaluate("Object.keys(localStorage)")) <= {"starmap-ui-v6"},
                page_a.evaluate("Object.keys(localStorage)"),
            )

            # 1. Plain field edit reaches the other browser without a refresh, and survives reload in a fresh context.
            unique_title = "共享看板 E2E 标题"
            page_a.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill(unique_title)
            page_a.locator("#detailTitle").press("Enter")
            page_b.wait_for_function(
                "(value) => document.querySelector('#detailTitle').value === value", arg=unique_title, timeout=6000
            )
            page_a.wait_for_timeout(300)
            check(
                "an edit in browser A appears in browser B without refresh and reports synced",
                "已同步" in page_a.locator("#syncStatus").inner_text()
                and page_b.locator(".map-node[data-node-id='n-align'] .node-title").inner_text() == unique_title
                and "starmap-ui-v6" in page_a.evaluate("Object.keys(localStorage)"),
            )
            ctx_c, page_c = open_page(browser, stack.link, errors, "C")
            wait_connected(page_c)
            check(
                "a brand-new browser context reads the persisted shared title from the server",
                page_c.locator("#detailTitle").input_value() == unique_title
                and page_c.evaluate("localStorage.getItem('starmap-demo-v5')") is None,
            )
            page_c.screenshot(path=str(SHOTS / "shared-synced.png"))
            ctx_c.close()

            # 2. Remote update while someone is typing: text + focus survive, then both changes merge.
            page_a.locator(".map-node[data-node-id='n-align']").click()
            page_a.wait_for_timeout(160)
            desc = page_a.locator("#nodeDescInput")
            desc.focus()
            typed_desc = "A 正在写备注：这条内容不能被远端更新冲掉。"
            desc.fill(typed_desc)
            page_a.wait_for_timeout(100)
            page_b.locator(".map-node[data-node-id='n-align']").click()
            page_b.wait_for_timeout(140)
            page_b.locator("[data-set-status='doing']").click()
            page_a.wait_for_function(
                "document.querySelector('.status-option[aria-pressed=\"true\"]').innerText.trim() === '进行中'", timeout=6000
            )
            check(
                "a remote status change does not wipe a focused, half-typed note",
                page_a.locator("#nodeDescInput").input_value() == typed_desc
                and page_a.evaluate("document.activeElement.id") == "nodeDescInput"
                and "正在输入的内容已保留" in page_a.locator("#toast").inner_text(),
                page_a.locator("#toast").inner_text(),
            )
            page_a.keyboard.press("Tab")
            page_b.wait_for_function(
                "(value) => document.querySelector('#nodeDescInput').value === value", arg=typed_desc, timeout=6000
            )
            check(
                "after blur both the typed note and the other browser's status change are saved",
                page_b.locator("#nodeDescInput").input_value() == typed_desc
                and page_b.locator(".status-option[aria-pressed='true']").inner_text().strip() == "进行中",
            )

            # 3. Same-field conflict: both editors type, A saves first, B saves last. B wins with a notice.
            for page in (page_a, page_b):
                page.locator(".map-node[data-node-id='n-interview']").click()
                page.wait_for_timeout(160)
            page_a.locator("#detailTitle").focus()
            page_b.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill("访谈 — A 的版本")
            page_b.locator("#detailTitle").fill("访谈 — B 的版本")
            page_a.locator("#detailTitle").press("Enter")
            page_a.wait_for_timeout(450)
            page_b.locator("#detailTitle").press("Enter")
            page_b.wait_for_function(
                "document.querySelector('#toast').innerText.includes('已采用你刚才保存的版本')", timeout=3000
            )
            page_a.wait_for_function(
                "document.querySelector('#detailTitle').value === '访谈 — B 的版本'", timeout=6000
            )
            page_a.wait_for_function(
                "document.querySelector('#toast').innerText.includes('有协作者同时修改了同一内容')", timeout=3000
            )
            board_now = api_request(stack.api_port)["board"]
            check(
                "same-field conflict ends with the latest save winning in both UIs, with explicit notices",
                board_now["groups"][0]["tasks"][0]["nodes"][1]["name"] == "访谈 — B 的版本"
                and page_b.locator("#detailTitle").input_value() == "访谈 — B 的版本"
                and page_a.locator("#detailTitle").input_value() == "访谈 — B 的版本",
            )
            page_a.screenshot(path=str(SHOTS / "shared-sync-conflict.png"))

            # 4. A failed save keeps the pending edit; Retry sends it after connectivity returns.
            def abort_put(route):
                if route.request.method == "PUT":
                    route.abort()
                else:
                    route.continue_()

            page_a.route("**/api/board", abort_put)
            pending_title = "断网期间写下的标题"
            page_a.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill(pending_title)
            page_a.locator("#detailTitle").press("Enter")
            page_a.wait_for_function("document.querySelector('#sharedGate').hidden === false", timeout=6000)
            check(
                "when a save fails, the editing surface locks behind an offline gate and no success is claimed",
                page_a.locator("#sharedGateTitle").inner_text() == "共享看板暂时离线"
                and page_a.locator("#sharedRetryBtn").is_visible()
                and page_a.locator(".app").get_attribute("inert") is not None
                and "离线" in page_a.locator("#syncStatus").inner_text(),
            )
            page_a.screenshot(path=str(SHOTS / "shared-offline.png"))
            page_a.unroute("**/api/board")
            page_a.locator("#sharedRetryBtn").click()
            wait_connected(page_a)
            page_a.wait_for_timeout(500)
            board_after_retry = api_request(stack.api_port)["board"]
            check(
                "Retry preserves and sends the pending edit instead of discarding it",
                board_after_retry["groups"][0]["tasks"][0]["nodes"][1]["name"] == pending_title
                and page_a.locator("#detailTitle").input_value() == pending_title,
            )

            # 5. Real server shutdown: gate appears, editing locks, restarting auto-reconnects.
            stack.stop_api()
            page_b.wait_for_function("document.querySelector('#sharedGate').hidden === false", timeout=7000)
            check(
                "stopping the local server shows the honest offline screen and locks editing",
                page_b.locator("#sharedGateTitle").inner_text() == "共享看板暂时离线"
                and page_b.locator("#sharedRetryBtn").is_visible()
                and page_b.locator(".app").get_attribute("inert") is not None
                and page_b.evaluate("document.activeElement.id") == "sharedRetryBtn",
                page_b.locator("#sharedGateTitle").inner_text(),
            )
            stack.start_api()
            page_b.wait_for_function("document.querySelector('#sharedGate').hidden === true", timeout=10000)
            page_b.wait_for_timeout(250)
            check(
                "after the server is back, polling reconnects automatically and restores the same data",
                "已同步" in page_b.locator("#syncStatus").inner_text()
                and page_b.locator("#detailTitle").input_value() == pending_title
                and page_b.locator(".app").get_attribute("inert") is None,
            )

            # 5b. A modal native dialog is in the browser top layer, above any
            # z-index: the offline gate must close it, or editing would remain possible.
            dialog_results = []
            for label, opener, dialog_selector in [
                ("node", "#mapPanel [data-open-new-node]", "#nodeDialog"),
                ("task", "#newTaskBtn", "#taskDialog"),
                ("group", "#newGroupBtn", "#groupDialog"),
            ]:
                page_a.locator(opener).click()
                page_a.wait_for_function("(selector) => document.querySelector(selector).open === true", arg=dialog_selector)
                page_a.route("**/api/board", lambda route: route.abort())
                page_a.wait_for_function("document.querySelector('#sharedGate').hidden === false", timeout=6000)
                page_a.wait_for_timeout(120)
                dialog_results.append((
                    label,
                    page_a.evaluate("(selector) => document.querySelector(selector).open", dialog_selector),
                    page_a.locator("#sharedGateTitle").inner_text() == "共享看板暂时离线"
                    and page_a.locator(".app").get_attribute("inert") is not None,
                ))
                page_a.unroute("**/api/board")
                page_a.locator("#sharedRetryBtn").click()
                wait_connected(page_a)
                page_a.wait_for_timeout(200)
            check(
                "the offline gate closes each open native dialog (node, task, group) so nothing stays editable above it",
                all(dialog_open is False and gate_ok for _, dialog_open, gate_ok in dialog_results),
                dialog_results,
            )

            # 5c. A 413 board-too-large must reach its own state, not the generic
            # offline loop. (The server's real size cap is covered by node tests.)
            def fake_too_large(route):
                if route.request.method == "PUT":
                    route.fulfill(
                        status=413,
                        headers={"Content-Type": "application/json", "Access-Control-Allow-Origin": "*"},
                        body='{"error":"board_too_large","message":"board is too large"}',
                    )
                else:
                    route.continue_()

            page_a.route("**/api/board", fake_too_large)
            page_a.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill("过大的修改不应进入自动重试循环")
            page_a.locator("#detailTitle").press("Enter")
            page_a.wait_for_function("document.querySelector('#sharedGate').hidden === false", timeout=6000)
            check(
                "an oversized board gets a specific 413 gate, not a false offline retry loop",
                page_a.locator("#sharedGateTitle").inner_text() == "看板内容超过了大小上限"
                and page_a.locator("#sharedRetryBtn").is_visible()
                and page_a.locator(".app").get_attribute("inert") is not None
                and "1.5 MB" in page_a.locator("#sharedGateNote").inner_text(),
            )
            page_a.unroute("**/api/board")
            page_a.locator("#sharedRetryBtn").click()
            wait_connected(page_a)
            page_a.wait_for_timeout(400)
            check(
                "manual retry after an oversized edit discards it, reloads the server version and re-enables editing",
                page_a.locator("#detailTitle").input_value() == pending_title
                and "已同步" in page_a.locator("#syncStatus").inner_text(),
            )

            # 5d. A view link renders the same board as read-only, keeps live
            # updates, and its key cannot write even if someone bypasses the UI.
            ctx_view, page_view = open_page(browser, stack.view_link, errors, "view")
            wait_connected(page_view)
            page_view.wait_for_timeout(350)
            view_state = page_view.evaluate(
                """() => ({
                  sync: document.querySelector('#syncStatus').innerText,
                  foot: document.querySelector('#footNotice').innerText,
                  railTitle: document.querySelector('.rail-demo strong').innerText,
                  railCopy: document.querySelector('.rail-demo span').innerText,
                  readonlyClass: document.documentElement.classList.contains('is-readonly'),
                  titleRO: document.querySelector('#detailTitle').readOnly,
                  descRO: document.querySelector('#nodeDescInput').readOnly,
                  linksRO: document.querySelector('#nodeLinkInput').readOnly,
                  summaryRO: document.querySelector('#groupSummary').readOnly,
                  statuses: document.querySelectorAll('.status-option').length,
                  enabledStatuses: document.querySelectorAll('.status-option:not([disabled])').length,
                  visibleMores: [...document.querySelectorAll('.nav-more-btn')].filter((el) => getComputedStyle(el).display !== 'none').length,
                  visibleNewNodes: [...document.querySelectorAll('.new-node-btn')].filter((el) => getComputedStyle(el).display !== 'none').length,
                  railActions: getComputedStyle(document.querySelector('.rail-actions')).display,
                  deleteDisplay: getComputedStyle(document.querySelector('#deleteNodeBtn')).display
                })"""
            )
            check(
                "the view link opens read-only: fields readonly, status buttons disabled, create/more/delete controls hidden",
                view_state["readonlyClass"] and "只读查看" in view_state["sync"] and view_state["foot"] == "共享看板 · 只读查看"
                and view_state["railTitle"] == "只读查看" and view_state["railCopy"] == "编辑请使用可编辑链接"
                and view_state["titleRO"] and view_state["descRO"] and view_state["linksRO"] and view_state["summaryRO"]
                and view_state["statuses"] == 4 and view_state["enabledStatuses"] == 0
                and view_state["visibleMores"] == 0 and view_state["visibleNewNodes"] == 0
                and view_state["railActions"] == "none" and view_state["deleteDisplay"] == "none",
                {k: v for k, v in view_state.items() if k in ("sync", "statuses", "enabledStatuses", "visibleMores", "visibleNewNodes")},
            )
            # The view key is a real read-only credential, not just a CSS trick.
            current_before_view_put = api_request(stack.api_port)
            view_put_request = urllib.request.Request(
                f"http://127.0.0.1:{stack.api_port}/api/board",
                data=json.dumps({"baseRevision": current_before_view_put["revision"], "board": current_before_view_put["board"]}).encode(),
                headers={"X-Board-Key": stack.view_key, "Content-Type": "application/json"}, method="PUT",
            )
            try:
                urllib.request.urlopen(view_put_request, timeout=3)
                view_put_status, view_put_error = 200, ""
            except urllib.error.HTTPError as error:
                view_put_status, view_put_error = error.code, json.loads(error.read()).get("error", "")
            # Now prove the view link still receives edits from the editable link.
            page_a.locator(".map-node[data-node-id='n-align']").click()
            page_a.wait_for_timeout(160)
            old_view_title = page_view.locator("#detailTitle").input_value()
            live_marker = "只读同步验证"
            page_a.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill(live_marker)
            page_a.locator("#detailTitle").press("Enter")
            page_view.wait_for_function("(value) => document.querySelector('#detailTitle').value === value", arg=live_marker, timeout=6000)
            page_a.locator("#detailTitle").focus()
            page_a.locator("#detailTitle").fill(old_view_title)
            page_a.locator("#detailTitle").press("Enter")
            page_view.wait_for_function("(value) => document.querySelector('#detailTitle').value === value", arg=old_view_title, timeout=6000)
            check(
                "the view link receives live edits from the editable link, while its own PUT is rejected with 403 read_only",
                view_put_status == 403 and view_put_error == "read_only"
                and api_request(stack.api_port)["revision"] >= current_before_view_put["revision"] + 2
                and "只读查看 · 已同步" in page_view.locator("#syncStatus").inner_text()
                and page_view.locator("#detailTitle").input_value() == old_view_title,
                (view_put_status, view_put_error, old_view_title),
            )
            page_view.screenshot(path=str(SHOTS / "shared-readonly.png"))
            ctx_view.close()

            # 6. Bad links and missing keys are explained, without hitting the server for a board.
            ctx_bad, page_bad = open_page(browser, f"{stack.page_url}#key=wrong-key", errors, "bad-key")
            page_bad.wait_for_function("document.querySelector('#sharedGate').hidden === false")
            page_bad.wait_for_timeout(450)
            check(
                "a wrong access key shows an invalid-link screen and leaves the app locked",
                page_bad.locator("#sharedGateTitle").inner_text() == "共享链接已失效"
                and page_bad.locator("#sharedRetryBtn").is_hidden()
                and page_bad.locator(".app").get_attribute("inert") is not None
                and page_bad.locator("#groupTitle").inner_text() == "增长实验",
            )
            ctx_bad.close()
            ctx_missing, page_missing = open_page(browser, stack.page_url, errors, "missing-key")
            page_missing.wait_for_function("document.querySelector('#sharedGate').hidden === false")
            page_missing.wait_for_timeout(250)
            check(
                "opening the configured GitHub Pages URL without a key explains how to get a complete link",
                page_missing.locator("#sharedGateTitle").inner_text() == "需要完整的共享链接"
                and page_missing.locator("#sharedRetryBtn").is_hidden(),
            )
            ctx_missing.close()

            check("shared-mode browsers produced no console or page errors", len(errors) == 0, errors[:6])
            browser.close()
    finally:
        stack.close()

    failed = [item for item in CHECKS if not item[1]]
    print()
    print(f"SUMMARY: {len(CHECKS) - len(failed)} / {len(CHECKS)} shared checks passed")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
