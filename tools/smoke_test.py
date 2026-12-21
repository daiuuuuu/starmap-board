"""Browser smoke tests for the static 星图 demo (round 4).

Requirements (not needed just to open the page):
    pip install playwright
    python tools/smoke_test.py

The script drives the real index.html in headless Chrome or Chromium. It uses
the locally installed Chrome when present and otherwise lets Playwright pick
its bundled browser. Set CHROME_PATH to point at a different executable.
"""

from __future__ import annotations

import os
import re
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
CHECKS: list[tuple[str, bool, str]] = []


def check(name: str, condition: bool, detail: object = "") -> None:
    ok = bool(condition)
    CHECKS.append((name, ok, str(detail)))
    print(("PASS" if ok else "FAIL"), name, f"- {detail}" if detail != "" else "")


def chrome_path() -> str | None:
    candidates = [
        os.environ.get("CHROME_PATH"),
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ]
    for candidate in candidates:
        if candidate and Path(candidate).exists():
            return candidate
    return None


def fresh(browser, width: int, height: int):
    context = browser.new_context(
        viewport={"width": width, "height": height},
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = context.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda error: errors.append(f"pageerror: {error}"))
    page.on(
        "console",
        lambda message: errors.append(f"{message.type}: {message.text}")
        if message.type in ("error", "warning")
        else None,
    )
    page.goto(URL)
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1150)
    return context, page, errors


def text(page: Page, selector: str) -> str:
    return page.locator(selector).inner_text().strip()


def stamp_ok(value: str) -> bool:
    return bool(re.search(r"状态更新于 \d{4}年\d{1,2}月\d{1,2}日 \d{2}:\d{2}", value))


def saved_state(page: Page):
    return page.evaluate("JSON.parse(localStorage.getItem('starmap-demo-v5'))")


def all_nodes(saved):
    return [node for group in saved["groups"] for task in group["tasks"] for node in task["nodes"]]


def node_by_id(saved, node_id):
    return next(node for node in all_nodes(saved) if node["id"] == node_id)


def drag_by(page: Page, locator, delta_x: float, delta_y: float) -> str:
    before = locator.get_attribute("style")
    box = locator.bounding_box()
    x = box["x"] + box["width"] / 2
    y = box["y"] + box["height"] / 2
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x + delta_x, y + delta_y, steps=8)
    page.wait_for_timeout(80)
    page.mouse.up()
    page.wait_for_timeout(320)
    return before


def test_desktop(browser) -> None:
    context, page, errors = fresh(browser, 1440, 900)

    # Initial clean board: every node starts as 待开始 on a fresh creation time.
    check("initial group", text(page, "#groupTitle") == "增长实验")
    check(
        "initial selected node is the first todo node and an inline input",
        page.locator("#detailTitle").input_value() == "需求对齐"
        and page.locator("#detailTitle").evaluate("(el) => el.tagName") == "INPUT",
    )
    check(
        "initial map is all 待开始",
        page.locator(".map-node").count() == 8
        and page.locator(".map-node.status-todo").count() == 8
        and page.locator("#edgeLayer path").count() == 9,
    )
    check(
        "initial nav tree has all eight tasks",
        page.locator(".nav-task").count() == 8
        and page.locator('.nav-task[aria-current="page"]').inner_text().strip() == "新用户引导优化",
    )
    check(
        "initial overview shows zero progress and 17 pending nodes",
        text(page, ".progress-pct") == "0%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["0", "0", "0", "17"]
        and "示例数据" in text(page, ".sample-tag"),
    )
    check(
        "linear strip shows name + creation time above and status-change time below",
        page.locator("#linearPanel").is_visible()
        and page.locator(".linear-node").count() == 8
        and page.locator(".linear-step .linear-created").first.inner_text() == "创建 2026-12-14 09:00"
        and page.locator(".linear-step .linear-status-time").first.inner_text() == "更改 2026-12-14 09:00"
        and page.locator(".linear-label").first.inner_text() == "需求对齐"
        and page.evaluate("getComputedStyle(document.querySelector('.linear-track'), '::before').height") == "2px"
        and page.evaluate("parseFloat(getComputedStyle(document.querySelector('.linear-track'), '::before').top)") == 53,
    )
    check(
        "desktop fits the first viewport without horizontal overflow",
        page.evaluate("document.documentElement.scrollWidth === innerWidth")
        and page.evaluate("document.documentElement.scrollHeight === 900"),
    )
    gutters = page.evaluate(
        """() => {
          const main = getComputedStyle(document.querySelector('main'));
          const top = getComputedStyle(document.querySelector('.topbar'));
          return {left: parseFloat(main.paddingLeft), right: parseFloat(main.paddingRight),
            topLeft: parseFloat(top.paddingLeft), topRight: parseFloat(top.paddingRight)};
        }"""
    )
    check(
        "desktop side safe areas are larger, with extra breathing room on the left and matching topbar alignment",
        gutters["left"] >= 26 and gutters["right"] >= 18 and gutters["left"] > gutters["right"] + 5
        and abs(gutters["topLeft"] - gutters["left"]) < 0.1
        and abs(gutters["topRight"] - gutters["right"]) < 0.1,
        gutters,
    )
    dock = page.evaluate(
        """() => {
          const stage = document.querySelector('#chartStage').getBoundingClientRect();
          const linear = document.querySelector('#linearPanel').getBoundingClientRect();
          const workspace = document.querySelector('.workspace-grid').getBoundingClientRect();
          return {stageHeight: stage.height, linearBottom: linear.bottom, workspaceBottom: workspace.bottom,
            viewportBottom: innerHeight, distanceFromViewportBottom: innerHeight - linear.bottom};
        }"""
    )
    check(
        "desktop star map stretches vertically and the linear strip docks at the bottom",
        dock["stageHeight"] >= 340
        and abs(dock["linearBottom"] - dock["workspaceBottom"]) < 1
        and dock["distanceFromViewportBottom"] <= 60,
        dock,
    )
    check(
        "sidebar layout: stacked full-width actions, chevron groups, compact footer",
        page.locator(".rail-actions").evaluate("(el) => getComputedStyle(el).flexDirection") == "column"
        and page.locator(".rail-actions .rail-action").first.bounding_box()["width"] > 180
        and page.locator(".group-chevron").count() == 3
        and page.locator(".rail-sample").count() == 0
        and page.locator(".rail-demo").bounding_box()["height"] < 70,
    )
    check(
        "single shared view with no role switch",
        page.locator(".role-switch").count() == 0
        and page.get_by_text("老板视角", exact=True).count() == 0
        and page.get_by_text("编辑视角", exact=True).count() == 0,
    )
    check(
        "create and add-group actions live in the left rail",
        page.locator("#rail #newTaskBtn").is_visible()
        and page.locator("#rail #newGroupBtn").is_visible()
        and page.locator(".page-actions #newTaskBtn").count() == 0
        and page.locator(".topbar #newTaskBtn").count() == 0,
    )
    check(
        "star map shows one task without category tabs",
        page.locator(".task-tabs, .task-tab, .task-meter").count() == 0
        and text(page, ".map-task-name") == "新用户引导优化"
        and page.locator(".nav-group").count() == 3,
    )
    check(
        "notes are a directly editable labelled field in the card, with no note button or list",
        page.locator("label[for='nodeDescInput']").inner_text() == "备注"
        and page.locator("#nodeDescInput").get_attribute("aria-label") == "备注"
        and page.get_by_role("button", name="添加备注").count() == 0
        and page.get_by_role("button", name="编辑节点").count() == 0
        and page.locator(".note-composer, .notes-list").count() == 0,
    )
    card_text = page.locator("#detailPanel").inner_text()
    check(
        "the old predecessor row and the two footer hint lines are gone from the card",
        "前置节点" not in card_text
        and "起始节点" not in card_text
        and "点击文字直接修改" not in card_text
        and "仅保存在此浏览器" not in card_text
        and page.locator(".inline-edit-note").count() == 0
        and page.locator(".meta-item-wide").count() == 0
        and page.locator("#inlineEditState").get_attribute("class") == "sr-only"
        and text(page, "#inlineEditState") == "",
    )
    links = page.locator("#nodeLinkInput")
    meta_box = page.locator(".detail-meta").bounding_box()
    links_box = links.bounding_box()
    delete_box = page.locator("#deleteNodeBtn").bounding_box()
    check(
        "an unnamed multi-line work-link box sits below the meta row, above the quiet delete action",
        links.count() == 1
        and links.evaluate("(el) => el.tagName") == "TEXTAREA"
        and links.get_attribute("aria-label") == "工作链接或文字"
        and "工作链接" in (links.get_attribute("placeholder") or "")
        and page.locator("label[for='nodeLinkInput']").count() == 0
        and links.input_value() == ""
        and links_box is not None and meta_box is not None and delete_box is not None
        and links_box["y"] >= meta_box["y"] + meta_box["height"] - 1
        and delete_box["y"] >= links_box["y"] + links_box["height"] - 1
        and links_box["width"] > 250,
        links_box,
    )

    # Direct status change: only statusChangedAt moves; createdAt is stable.
    initial_stamp = text(page, ".status-updated")
    page.locator("[data-set-status='done']").click()
    page.wait_for_timeout(240)
    now_stamp = text(page, ".status-updated")
    check(
        "status button changes state and recomputes progress",
        "status-done" in (page.locator(".map-node.is-selected").get_attribute("class") or "")
        and text(page, ".progress-pct") == "6%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["1", "0", "0", "16"]
        and text(page, ".status-option[aria-pressed='true']") == "已完成",
    )
    check(
        "status change stamps a new status-change time and shows it",
        stamp_ok(now_stamp) and now_stamp != initial_stamp and "状态更新于" in text(page, "#toast"),
        f"{initial_stamp} -> {now_stamp}",
    )
    saved = saved_state(page)
    saved_align = node_by_id(saved, "n-align")
    check(
        "status and both timestamps persist locally in v5 without notes",
        saved["version"] == 5
        and saved_align["status"] == "done"
        and bool(re.fullmatch(r"\d{4}-\d{2}-\d{2} \d{2}:\d{2}", saved_align["statusChangedAt"]))
        and saved_align["createdAt"] == "2026-12-14 09:00"
        and saved_align["statusChangedAt"] != saved_align["createdAt"]
        and all(node.get("createdAt") for node in all_nodes(saved))
        and all("notes" not in node for node in all_nodes(saved)),
    )
    check(
        "initial state set all other nodes to 待开始",
        len([node for group in saved["groups"] if group["id"] == "growth" for task in group["tasks"] for node in task["nodes"]]) == 17
        and sum(1 for node in all_nodes(saved) if node["status"] == "todo") == 38,
    )
    check(
        "linear strip update changes only the lower status-change time",
        page.locator(".linear-step.is-selected .linear-created").inner_text() == "创建 2026-12-14 09:00"
        and page.locator(".linear-step.is-selected .linear-status-time").inner_text().startswith("更改 ")
        and page.locator(".linear-step.is-selected .linear-status-time").inner_text() != "更改 2026-12-14 09:00",
    )
    page.locator("[data-set-status='todo']").click()
    page.wait_for_timeout(240)
    check(
        "status can be changed back to 待开始 from the same view",
        text(page, ".progress-pct") == "0%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["0", "0", "0", "17"]
        and "status-todo" in (page.locator(".map-node.is-selected").get_attribute("class") or ""),
    )

    # 备注 is directly editable; editing it never changes the status or status-change time.
    stamp_before_remark = text(page, ".status-updated")
    before_remark = node_by_id(saved_state(page), "n-align")
    remark = page.locator("#nodeDescInput")
    remark.focus()
    remark.fill("备注：先确认激活口径和数据负责人。")
    remark.press("Tab")
    page.wait_for_timeout(220)
    after_remark = node_by_id(saved_state(page), "n-align")
    check(
        "备注 saves directly on blur and mirrors to state",
        remark.input_value() == "备注：先确认激活口径和数据负责人。"
        and after_remark["desc"] == "备注：先确认激活口径和数据负责人。"
        and "已保存" in text(page, "#inlineEditState")
        and "节点内容已保存" in text(page, "#toast"),
    )
    check(
        "editing 备注 does not move statusChangedAt or change status",
        text(page, ".status-updated") == stamp_before_remark
        and after_remark["status"] == "todo"
        and after_remark["statusChangedAt"] == before_remark["statusChangedAt"]
        and after_remark["createdAt"] == before_remark["createdAt"]
        and after_remark["updatedAt"] != before_remark["updatedAt"]
        and text(page, ".status-option[aria-pressed='true']") == "待开始",
    )
    remark.focus()
    remark.fill("点击状态时，备注也要保存。")
    page.locator("[data-set-status='doing']").click()
    page.wait_for_timeout(300)
    during_edit = node_by_id(saved_state(page), "n-align")
    check(
        "status change still works while 备注 is being edited and keeps the remark",
        "status-doing" in (page.locator(".map-node.is-selected").get_attribute("class") or "")
        and remark.input_value() == "点击状态时，备注也要保存。"
        and during_edit["desc"] == "点击状态时，备注也要保存。"
        and during_edit["status"] == "doing"
        and stamp_ok(text(page, ".status-updated")),
    )
    page.locator("[data-set-status='todo']").click()
    page.wait_for_timeout(220)

    # Dragging a node still works and survives reload.
    drag_node = page.locator('.map-node[data-node-id="n-align"]')
    before_style = drag_by(page, drag_node, 86, 36)
    moved_style = page.locator('.map-node[data-node-id="n-align"]').get_attribute("style")
    check(
        "drag moves a node, selects it and gives feedback",
        moved_style != before_style
        and page.locator("#detailTitle").input_value() == "需求对齐"
        and "节点位置已保存" in text(page, "#toast"),
        f"{before_style} -> {moved_style}",
    )
    saved = saved_state(page)
    saved_align = node_by_id(saved, "n-align")
    check("dragged position is stored in local state", saved_align["pos"]["w"] != [104, 246], saved_align["pos"]["w"])
    page.reload()
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1000)
    check(
        "custom node position survives reload",
        page.locator('.map-node[data-node-id="n-align"]').get_attribute("style") == moved_style
        and page.locator("#detailTitle").input_value() == "需求对齐",
    )

    # Navigation tree switches tasks and groups without any in-map categories.
    page.locator(".nav-task", has_text="邀请有礼 2.0").click()
    page.wait_for_timeout(180)
    first_task_node = page.locator(".map-node").first.locator(".node-title").inner_text()
    check(
        "nav task switches map, linear panel and editable card",
        text(page, ".map-task-name") == "邀请有礼 2.0"
        and page.locator("#detailTitle").input_value() == first_task_node
        and page.locator(".map-node").count() == 5
        and page.locator(".linear-node").count() == 5
        and page.locator(".map-node.status-todo").count() == 5,
    )
    check("nav task keeps keyboard focus", page.evaluate("document.activeElement?.dataset.navTaskId === 'invite'"))

    page.locator(".group-item", has_text="官网改版").click()
    page.wait_for_timeout(180)
    first_group_node = page.locator(".map-node").first.locator(".node-title").inner_text()
    check(
        "group switch refreshes the shared view",
        text(page, "#groupTitle") == "官网改版"
        and text(page, ".progress-pct") == "0%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["0", "0", "0", "13"]
        and text(page, ".map-task-name") == "首页叙事重写"
        and page.locator("#detailTitle").input_value() == first_group_node,
    )

    page.locator(".map-node", has_text="评审定稿").click()
    page.wait_for_timeout(180)
    check("map node opens editable card", page.locator("#detailTitle").input_value() == "评审定稿")
    check("map selection keeps focus on the node button", page.evaluate("document.activeElement?.dataset.nodeId === 'hn-review'"))

    status_before_inline = node_by_id(saved_state(page), "hn-review")
    stamp_before_inline = text(page, ".status-updated")

    # The right card is directly editable: title, 备注, owner, date.
    title = page.locator("#detailTitle")
    title.focus()
    title.fill("评审定稿（已通过）")
    title.press("Enter")
    page.wait_for_timeout(180)
    check(
        "inline title saves on Enter and updates the map",
        title.input_value() == "评审定稿（已通过）"
        and page.locator(".map-node[data-node-id='hn-review'] .node-title").inner_text() == "评审定稿（已通过）"
        and "已保存" in text(page, "#inlineEditState"),
    )
    check(
        "inline title also updates the linear label without changing its times",
        page.locator('.linear-node[data-linear-node="hn-review"] .linear-label').inner_text() == "评审定稿（已通过）"
        and page.locator('.linear-node[data-linear-node="hn-review"] .linear-created').inner_text() == "创建 2026-12-09 11:06"
        and page.locator('.linear-node[data-linear-node="hn-review"] .linear-status-time').inner_text() == "更改 2026-12-09 11:06",
    )
    owner = page.locator('[data-node-field="owner"]')
    owner.focus()
    owner.fill("周宁 / 产品")
    owner.press("Enter")
    page.wait_for_timeout(120)
    due = page.locator('[data-node-field="due"]')
    due.focus()
    due.fill("2026-12-28")
    page.wait_for_timeout(100)
    due.fill("2026-12-29")
    page.wait_for_timeout(180)
    check(
        "a second date edit in one focus session still saves",
        due.input_value() == "2026-12-29"
        and "已保存" in text(page, "#inlineEditState")
        and node_by_id(saved_state(page), "hn-review")["due"] == "2026-12-29",
    )
    desc = page.locator("#nodeDescInput")
    desc.focus()
    desc.fill("备注：评审通过，记录 2 个后续优化项。")
    desc.press("Tab")
    page.wait_for_timeout(160)
    links.focus()
    link_value = "https://example.com/spec\nhttps://example.com/board?id=1\nhttps://example.com/notes"
    links.fill(link_value)
    links.press("Tab")
    page.wait_for_timeout(220)
    links_after = node_by_id(saved_state(page), "hn-review")
    check(
        "the work-link box saves directly on blur, including multiple lines, without renaming the field",
        links.input_value() == link_value
        and links_after["links"] == link_value
        and links.bounding_box()["height"] > 60
        and "已保存" in text(page, "#inlineEditState")
        and "节点内容已保存" in text(page, "#toast")
        and "仅保存在此浏览器" not in text(page, "#toast")
        and "前置节点" not in page.locator("#detailPanel").inner_text()
        and "点击文字直接修改" not in page.locator("#detailPanel").inner_text()
        and "仅保存在此浏览器" not in page.locator("#detailPanel").inner_text(),
    )
    after_inline = node_by_id(saved_state(page), "hn-review")
    check(
        "inline owner, date and 备注 update mirrors",
        owner.input_value() == "周宁 / 产品"
        and due.input_value() == "2026-12-29"
        and "12月29日" in text(page, ".map-node[data-node-id='hn-review'] .node-meta")
        and desc.input_value() == "备注：评审通过，记录 2 个后续优化项。"
        and "已保存" in text(page, "#inlineEditState"),
    )
    check(
        "inline edits persist locally",
        after_inline["name"] == "评审定稿（已通过）"
        and after_inline["owner"] == "周宁 / 产品"
        and after_inline["due"] == "2026-12-29"
        and after_inline["desc"] == "备注：评审通过，记录 2 个后续优化项。"
        and after_inline["links"] == link_value,
    )
    check(
        "inline edits including 备注 leave status and status-change time untouched",
        after_inline["status"] == status_before_inline["status"]
        and after_inline["statusChangedAt"] == status_before_inline["statusChangedAt"]
        and after_inline["createdAt"] == status_before_inline["createdAt"]
        and text(page, ".status-updated") == stamp_before_inline,
    )
    title.focus()
    title.fill("")
    title.press("Enter")
    page.wait_for_timeout(160)
    check(
        "empty inline title is rejected and restored",
        title.input_value() == "评审定稿（已通过）"
        and "名称不能为空" in text(page, "#inlineEditState")
        and "名称不能为空" in text(page, "#toast")
        and page.locator(".map-node[data-node-id='hn-review'] .node-title").inner_text() == "评审定稿（已通过）",
    )

    page.locator("[data-set-status='done']").click()
    page.wait_for_timeout(240)
    changed_review = node_by_id(saved_state(page), "hn-review")
    check(
        "status quick-change updates star, progress and timestamp",
        "status-done" in (page.locator(".map-node.is-selected").get_attribute("class") or "")
        and text(page, ".progress-pct") == "8%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["1", "0", "0", "12"]
        and stamp_ok(text(page, ".status-updated"))
        and text(page, ".status-updated") != stamp_before_inline
        and "刚刚更新" in text(page, ".map-node.is-selected .node-meta")
        and "状态更新于" in text(page, "#toast"),
    )
    check(
        "status change moves only the linear lower time; 备注 and creation time stay",
        changed_review["createdAt"] == status_before_inline["createdAt"]
        and changed_review["statusChangedAt"] != status_before_inline["statusChangedAt"]
        and changed_review["desc"] == after_inline["desc"]
        and page.locator('.linear-node[data-linear-node="hn-review"] .linear-created').inner_text() == "创建 2026-12-09 11:06"
        and page.locator('.linear-node[data-linear-node="hn-review"] .linear-status-time').inner_text() != "更改 2026-12-09 11:06",
    )
    check("no edit-node button appears after inline edit", page.locator("#editNodeBtn").count() == 0 and page.get_by_role("button", name="编辑节点").count() == 0)
    page.wait_for_timeout(3400)
    check("recent marker clears", "刚刚更新" not in text(page, ".map-node.is-selected .node-meta"))

    # Linear strip selects the same node with keyboard focus restored on desktop.
    page.locator(".linear-node", has_text="首页设计稿").click()
    page.wait_for_timeout(200)
    check(
        "linear strip node selects the same node",
        page.locator("#detailTitle").input_value() == "首页设计稿"
        and text(page, ".map-node.is-selected .node-title") == "首页设计稿"
        and page.evaluate("document.activeElement?.dataset.linearNode === 'hn-design'"),
    )
    page.locator(".map-node", has_text="评审定稿（已通过）").click()
    page.wait_for_timeout(160)

    # New node dialog is create-only; every new node starts 待开始 and records created + status time.
    page.locator("#mapPanel [data-open-new-node]").click()
    page.wait_for_timeout(140)
    check("new-node dialog has no status selector (new nodes default to 待开始)", page.locator("#nodeStatus").count() == 0)
    page.locator("#nodeSubmitBtn").click()
    page.wait_for_timeout(100)
    check("node title is required", page.locator("#nodeTitleError").is_visible() and text(page, "#nodeTitleError") == "请填写节点名称。")
    page.locator("#nodeTitle").fill("对外发布")
    page.locator("#nodeAfter").select_option("hn-review")
    page.locator("#nodeDesc").fill("备注：确认发布渠道与时间。")
    page.locator("#nodeSubmitBtn").click()
    page.wait_for_timeout(260)
    saved = saved_state(page)
    selected_new = page.locator(".map-node.is-selected")
    check(
        "new node appears in star map, linear strip and editable card as 待开始",
        page.locator(".map-node").count() == 6
        and page.locator(".linear-node").count() == 6
        and page.locator("#detailTitle").input_value() == "对外发布"
        and text(page, ".status-option[aria-pressed='true']") == "待开始"
        and "status-todo" in (selected_new.get_attribute("class") or "")
        and "just-changed" in (selected_new.get_attribute("class") or ""),
    )
    check("new node has a status-change stamp", stamp_ok(text(page, ".status-updated")))
    new_node = next(node for node in all_nodes(saved) if node["name"] == "对外发布")
    check(
        "new node is stored without notes, with creation = status-change time",
        new_node["status"] == "todo"
        and new_node["createdAt"] == new_node["statusChangedAt"]
        and new_node["desc"] == "备注：确认发布渠道与时间。"
        and "notes" not in new_node
        and both_times_equal(selected_new, page),
    )

    page.locator("#mapPanel [data-open-new-node]").click()
    page.wait_for_timeout(140)
    page.locator("#nodeTitle").fill("预热物料")
    page.locator("#nodeTask").select_option("case-library")
    page.wait_for_timeout(100)
    page.locator("#nodeAfter").select_option("cl-audit")
    page.locator("#nodeSubmitBtn").click()
    page.wait_for_timeout(240)
    check(
        "new node can join another task in the group",
        page.locator("#detailTitle").input_value() == "预热物料"
        and text(page, ".map-task-name") == "案例库重构"
        and page.locator(".linear-node").count() == 5
        and text(page, ".status-option[aria-pressed='true']") == "待开始",
    )

    page.locator("#newTaskBtn").click()
    page.wait_for_timeout(140)
    page.locator("#taskSubmitBtn").click()
    page.wait_for_timeout(100)
    check("task title is required", page.locator("#taskNameError").is_visible())
    page.locator("#taskName").fill("新用户召回实验")
    page.locator("#taskGroup").select_option("delivery")
    page.locator("#taskGoal").fill("用一封有明确价值的邮件，把沉默用户带回工作台。")
    page.locator("#taskSubmitBtn").click()
    page.wait_for_timeout(260)
    check(
        "new task creates four connected todo stars and four linear nodes",
        text(page, "#groupTitle") == "客户交付"
        and page.locator(".map-node").count() == 4
        and page.locator(".map-node.status-todo").count() == 4
        and page.locator(".linear-node").count() == 4
        and page.locator("#detailTitle").input_value() == "需求确认"
        and text(page, ".nav-task[aria-current='page']") == "新用户召回实验",
    )
    saved = saved_state(page)
    new_task = next(task for group in saved["groups"] for task in group["tasks"] if task["name"] == "新用户召回实验")
    check(
        "new task is persisted locally with todo defaults and creation times",
        all(node["status"] == "todo" and node.get("createdAt") == node.get("statusChangedAt") for node in new_task["nodes"]),
    )

    # Reload persistence.
    page.reload()
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1000)
    check("reload restores new task selection", text(page, "#groupTitle") == "客户交付" and page.locator("#detailTitle").input_value() == "需求确认")
    page.locator(".group-item", has_text="官网改版").click()
    page.wait_for_timeout(180)
    page.locator(".nav-task", has_text="首页叙事重写").click()
    page.wait_for_timeout(180)
    check(
        "reload preserves new node in map and linear strip",
        page.locator(".map-node", has_text="对外发布").count() == 1 and page.locator(".linear-node", has_text="对外发布").count() == 1,
    )
    page.locator(".map-node", has_text="评审定稿（已通过）").click()
    page.wait_for_timeout(180)
    check(
        "reload preserves inline edits including 备注 and progress",
        page.locator("#detailTitle").input_value() == "评审定稿（已通过）"
        and page.locator('[data-node-field="owner"]').input_value() == "周宁 / 产品"
        and page.locator('[data-node-field="due"]').input_value() == "2026-12-29"
        and page.locator("#nodeDescInput").input_value() == "备注：评审通过，记录 2 个后续优化项。"
        and page.locator("#nodeLinkInput").input_value() == link_value
        and text(page, ".progress-pct") == "7%"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["1", "0", "0", "14"],
    )

    # List view and the same editable card.
    page.locator(".view-btn[data-view='list']").click()
    page.wait_for_timeout(220)
    headers = [value.strip() for value in page.locator(".nodes-table thead th").all_inner_texts()]
    check(
        "list view replaces chart and linear strip, without notes column",
        page.locator("#listPanel").is_visible()
        and not page.locator("#mapPanel").is_visible()
        and not page.locator("#linearPanel").is_visible()
        and page.locator(".node-row").count() == 15
        and headers == ["节点", "状态", "负责人", "计划日期"],
    )
    page.locator(".node-link", has_text="信息架构").click()
    page.wait_for_timeout(200)
    check(
        "list node switches detail and task in place",
        page.locator("#detailTitle").input_value() == "信息架构"
        and page.locator(".node-row.is-selected .node-link").inner_text().strip() == "信息架构",
    )
    page.locator(".view-btn[data-view='chart']").click()
    page.wait_for_timeout(220)
    check(
        "chart returns on the matching task with linear strip",
        text(page, ".map-task-name") == "案例库重构"
        and page.locator("#linearPanel").is_visible()
        and page.locator(".linear-node").count() == 5
        and page.locator("#edgeLayer path").count() >= 3,
    )

    # Add a group from the rail, then start its first task.
    page.locator("#newGroupBtn").click()
    page.wait_for_timeout(140)
    page.locator("#groupSubmitBtn").click()
    page.wait_for_timeout(100)
    check("group name is required", page.locator("#groupNameError").is_visible() and text(page, "#groupNameError") == "请填写分组名称。")
    page.locator("#groupName").fill("内部运营")
    page.locator("#groupDesc").fill("整理内部流程与运营节奏。")
    page.locator("#groupSubmitBtn").click()
    page.wait_for_timeout(260)
    check(
        "new group is selected and shows an honest empty state",
        text(page, "#groupTitle") == "内部运营"
        and page.locator(".group-item").count() == 4
        and "这个分组还没有任务" in text(page, "#mapPanel")
        and not page.locator("#linearPanel").is_visible()
        and page.evaluate("document.activeElement?.id === 'newTaskBtn'"),
    )
    page.locator("#newTaskBtn").click()
    page.wait_for_timeout(140)
    check("task dialog defaults to the new group", page.locator("#taskGroup option:checked").inner_text().strip() == "内部运营")
    page.locator("#taskName").fill("月度复盘")
    page.locator(".template-option", has_text="只建起点").click()
    page.locator("#taskSubmitBtn").click()
    page.wait_for_timeout(240)
    check(
        "single-start template shows one todo linear node and hides the line",
        text(page, "#groupTitle") == "内部运营"
        and text(page, ".map-task-name") == "月度复盘"
        and page.locator(".map-node").count() == 1
        and page.locator(".map-node.status-todo").count() == 1
        and page.locator(".linear-node").count() == 1
        and page.locator(".linear-track.is-single").count() == 1,
    )

    page.once("dialog", lambda dialog: dialog.accept())
    page.locator("#resetDemo").click()
    page.wait_for_timeout(320)
    check(
        "reset restores seed state (all todo, first node selected)",
        text(page, "#groupTitle") == "增长实验"
        and page.locator("#detailTitle").input_value() == "需求对齐"
        and text(page, ".progress-pct") == "0%"
        and page.locator(".group-item").count() == 3
        and page.locator(".linear-node").count() == 8
        and page.locator(".map-node.status-todo").count() == 8,
    )
    check("no desktop console errors", len(errors) == 0, errors)
    context.close()


def both_times_equal(selected_new, page: Page) -> bool:
    """Check a freshly created node from its selected card and linear step."""
    if not selected_new:
        return False
    node_id = selected_new.get_attribute("data-node-id")
    created = page.locator(f'.linear-node[data-linear-node="{node_id}"] .linear-created').inner_text()
    changed = page.locator(f'.linear-node[data-linear-node="{node_id}"] .linear-status-time').inner_text()
    return created.startswith("创建 ") and changed == "更改 " + created.removeprefix("创建 ")


def is_green(value: str) -> bool:
    numbers = [int(part) for part in re.findall(r"\d+", value)[:3]]
    return len(numbers) == 3 and numbers[1] > numbers[0] + 20 and numbers[1] > numbers[2] + 10


def test_archive(browser) -> None:
    context, page, errors = fresh(browser, 1440, 900)
    menu = page.locator("#navMenu")
    check(
        "initially there are no archived items and no completion checks",
        page.locator(".nav-archive").count() == 0
        and page.locator(".task-check").count() == 0
        and page.locator(".nav-task-row.is-complete").count() == 0
        and menu.is_hidden(),
    )

    # Incomplete work cannot be archived; deleting stays available behind a confirmation.
    page.get_by_role("button", name="任务操作：新用户引导优化").click()
    page.wait_for_timeout(140)
    check(
        "task menu blocks archive until every node is complete",
        menu.is_visible()
        and menu.locator('[data-menu-action="archive-task"]').is_disabled()
        and not menu.locator('[data-menu-action="delete-task"]').is_disabled()
        and "所有节点完成后可归档" in menu.inner_text(),
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(120)
    check(
        "Escape closes the action menu and returns focus to its trigger",
        menu.is_hidden()
        and page.evaluate("document.activeElement?.getAttribute('aria-label') === '任务操作：新用户引导优化'"),
    )
    page.get_by_role("button", name="分组操作：增长实验").click()
    page.wait_for_timeout(140)
    check(
        "group menu blocks archive until all its tasks are complete",
        menu.locator('[data-menu-action="archive-group"]').is_disabled()
        and not menu.locator('[data-menu-action="delete-group"]').is_disabled()
        and "分组内所有任务完成后可归档" in menu.inner_text(),
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(100)

    # A one-node group makes completion/archive flows quick to exercise.
    page.locator("#newGroupBtn").click()
    page.wait_for_timeout(140)
    page.locator("#groupName").fill("收尾测试")
    page.locator("#groupDesc").fill("验证归档。")
    page.locator("#groupSubmitBtn").click()
    page.wait_for_timeout(240)
    page.locator("#newTaskBtn").click()
    page.wait_for_timeout(140)
    page.locator("#taskName").fill("发布收尾")
    page.locator(".template-option", has_text="只建起点").click()
    page.locator("#taskSubmitBtn").click()
    page.wait_for_timeout(240)
    check(
        "a new unfinished task has no green check yet",
        page.locator(".nav-task-row.is-complete").count() == 0 and page.locator(".task-check").count() == 0,
    )

    page.locator("[data-set-status='done']").click()
    page.wait_for_timeout(260)
    nav_check = page.locator(".nav-task-row.is-complete .task-check")
    check(
        "completing every node adds a green check in the left navigation",
        page.locator(".nav-task-row.is-complete").count() == 1
        and nav_check.count() == 1
        and nav_check.is_visible()
        and is_green(nav_check.evaluate("(el) => getComputedStyle(el).color"))
        and page.locator(".nav-task[aria-current='page']").get_attribute("aria-label").endswith("，已完成")
        and text(page, ".progress-pct") == "100%",
        nav_check.evaluate("(el) => getComputedStyle(el).color") if nav_check.count() else "missing",
    )

    page.get_by_role("button", name="任务操作：发布收尾").click()
    page.wait_for_timeout(140)
    check("archive action becomes enabled for a completed task", not menu.locator('[data-menu-action="archive-task"]').is_disabled())
    menu.locator('[data-menu-action="archive-task"]').click()
    page.wait_for_timeout(280)
    saved = saved_state(page)
    parked_group = next(group for group in saved["groups"] if group["name"] == "收尾测试")
    check(
        "archiving a task moves it from the active nav into the archived section",
        page.locator(".nav-task").count() == 8
        and page.locator(".nav-archive").is_visible()
        and "发布收尾" in text(page, ".nav-archive")
        and page.locator(".nav-archive .task-check").count() == 1
        and page.locator(".nav-task-row.is-complete").count() == 0
        and text(page, "#groupTitle") == "增长实验"
        and "任务已归档" in text(page, "#toast"),
    )
    check(
        "archived task is persisted in v5 with archivedAt, not deleted",
        saved["version"] == 5
        and len(parked_group["tasks"]) == 0
        and len(parked_group["archivedTasks"]) == 1
        and parked_group["archivedTasks"][0]["name"] == "发布收尾"
        and bool(parked_group["archivedTasks"][0].get("archivedAt")),
    )

    page.reload()
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1000)
    check(
        "archived task survives reload in the archived section",
        page.locator(".nav-archive").is_visible()
        and "发布收尾" in text(page, ".nav-archive")
        and page.locator(".group-item", has_text="收尾测试").count() == 1,
    )
    page.get_by_role("button", name="恢复任务：发布收尾").click()
    page.wait_for_timeout(280)
    check(
        "restoring an archived task returns it to its group with completion and green check intact",
        text(page, "#groupTitle") == "收尾测试"
        and page.locator(".nav-task[aria-current='page']").inner_text().strip() == "发布收尾"
        and page.locator(".nav-task-row.is-complete").count() == 1
        and is_green(page.locator(".nav-task-row.is-complete .task-check").evaluate("(el) => getComputedStyle(el).color"))
        and page.locator(".nav-archive").count() == 0
        and "任务已恢复" in text(page, "#toast"),
    )

    page.get_by_role("button", name="分组操作：收尾测试").click()
    page.wait_for_timeout(140)
    check("archive action is enabled for a completed group", not menu.locator('[data-menu-action="archive-group"]').is_disabled())
    menu.locator('[data-menu-action="archive-group"]').click()
    page.wait_for_timeout(280)
    saved = saved_state(page)
    check(
        "archiving a group removes it from active groups and lists it in the archived section",
        page.locator(".group-item").count() == 3
        and page.locator(".group-item", has_text="收尾测试").count() == 0
        and page.locator(".nav-archive").is_visible()
        and "收尾测试" in text(page, ".nav-archive")
        and "1 项任务 · 1 个节点" in text(page, ".nav-archive")
        and [group["name"] for group in saved["archivedGroups"]] == ["收尾测试"]
        and text(page, "#groupTitle") != "收尾测试"
        and "分组已归档" in text(page, "#toast"),
    )

    page.reload()
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1000)
    check(
        "archived group survives reload and remains restorable",
        page.locator(".group-item").count() == 3
        and page.locator(".nav-archive").is_visible()
        and page.get_by_role("button", name="恢复分组：收尾测试").count() == 1,
    )
    page.get_by_role("button", name="恢复分组：收尾测试").click()
    page.wait_for_timeout(280)
    check(
        "restoring an archived group brings back its task, selection and green check",
        text(page, "#groupTitle") == "收尾测试"
        and page.locator(".group-item").count() == 4
        and page.locator(".nav-task[aria-current='page']").inner_text().strip() == "发布收尾"
        and page.locator(".nav-task-row.is-complete").count() == 1
        and page.locator(".nav-archive").count() == 0
        and "分组已恢复" in text(page, "#toast"),
    )

    # Delete a task: cancel keeps it, confirm removes it and moves selection to remaining work.
    page.get_by_role("button", name="任务操作：发布收尾").click()
    page.wait_for_timeout(140)
    page.once("dialog", lambda dialog: dialog.dismiss())
    menu.locator('[data-menu-action="delete-task"]').click()
    page.wait_for_timeout(200)
    check(
        "cancelling task deletion keeps the task and group selection",
        text(page, "#groupTitle") == "收尾测试"
        and page.locator(".nav-task", has_text="发布收尾").count() == 1,
    )
    page.get_by_role("button", name="任务操作：发布收尾").click()
    page.wait_for_timeout(140)
    page.once("dialog", lambda dialog: dialog.accept())
    menu.locator('[data-menu-action="delete-task"]').click()
    page.wait_for_timeout(300)
    saved = saved_state(page)
    emptied = next(group for group in saved["groups"] if group["name"] == "收尾测试")
    check(
        "confirming task deletion removes it permanently and re-selects remaining work",
        page.locator(".nav-task").count() == 8
        and page.locator(".nav-task", has_text="发布收尾").count() == 0
        and page.locator(".group-item", has_text="收尾测试").count() == 1
        and len(emptied["tasks"]) == 0
        and len(emptied["archivedTasks"]) == 0
        and text(page, "#groupTitle") == "增长实验"
        and "任务已删除" in text(page, "#toast"),
    )

    # Delete the now-empty group: cancel then confirm.
    page.get_by_role("button", name="分组操作：收尾测试").click()
    page.wait_for_timeout(140)
    check(
        "empty group menu allows deletion but keeps archive disabled",
        menu.locator('[data-menu-action="archive-group"]').is_disabled()
        and not menu.locator('[data-menu-action="delete-group"]').is_disabled(),
    )
    page.once("dialog", lambda dialog: dialog.dismiss())
    menu.locator('[data-menu-action="delete-group"]').click()
    page.wait_for_timeout(180)
    check("cancelling group deletion keeps the group", page.locator(".group-item", has_text="收尾测试").count() == 1)
    page.get_by_role("button", name="分组操作：收尾测试").click()
    page.wait_for_timeout(140)
    page.once("dialog", lambda dialog: dialog.accept())
    menu.locator('[data-menu-action="delete-group"]').click()
    page.wait_for_timeout(280)
    saved = saved_state(page)
    check(
        "confirming group deletion removes it permanently",
        page.locator(".group-item").count() == 3
        and page.locator(".group-item", has_text="收尾测试").count() == 0
        and [group["name"] for group in saved["groups"]] == ["增长实验", "官网改版", "客户交付"]
        and saved["archivedGroups"] == []
        and "分组已删除" in text(page, "#toast"),
    )
    check("no archive console errors", len(errors) == 0, errors)
    context.close()


def test_node_delete(browser) -> None:
    context, page, errors = fresh(browser, 1440, 900)
    check(
        "the detail card exposes a quiet 删除节点 action",
        page.locator("#deleteNodeBtn").is_visible()
        and text(page, "#deleteNodeBtn") == "删除节点"
        and page.locator("#deleteNodeBtn").get_attribute("title") == "删除当前节点",
    )

    # 引导原型 sits mid-task and has dependents; use it to verify dependency cleanup.
    page.locator('.map-node[data-node-id="n-prototype"]').click()
    page.wait_for_timeout(180)
    task_nodes_before = list(all_nodes(saved_state(page)))
    dependents_before = [node["name"] for node in task_nodes_before if "n-prototype" in (node.get("deps") or [])]
    check(
        "the chosen middle node has dependents before deletion",
        page.locator("#detailTitle").input_value() == "引导原型"
        and len(dependents_before) == 2
        and page.locator("#edgeLayer path").count() == 9,
        dependents_before,
    )

    dialogs: list[str] = []
    page.once("dialog", lambda dialog: dialog.dismiss())
    page.locator("#deleteNodeBtn").click()
    page.wait_for_timeout(180)
    check(
        "cancelling node deletion keeps the node and selection",
        page.locator(".map-node").count() == 8
        and page.locator('.map-node[data-node-id="n-prototype"]').count() == 1
        and page.locator("#detailTitle").input_value() == "引导原型",
    )

    def accept_and_record(dialog) -> None:
        dialogs.append(dialog.message)
        dialog.accept()

    page.once("dialog", accept_and_record)
    page.locator("#deleteNodeBtn").click()
    page.wait_for_timeout(300)
    saved = saved_state(page)
    current_task = next(task for group in saved["groups"] for task in group["tasks"] if task["id"] == saved["selectedTaskId"])
    remaining_nodes = current_task["nodes"]
    check(
        "confirming node deletion removes it from map, linear strip and saved state",
        page.locator(".map-node").count() == 7
        and page.locator(".linear-node").count() == 7
        and page.locator('.map-node[data-node-id="n-prototype"]').count() == 0
        and all(node["id"] != "n-prototype" for node in remaining_nodes)
        and "节点已删除" in text(page, "#toast")
        and bool(dialogs) and "无法恢复" in dialogs[-1],
    )
    check(
        "dependencies pointing at the deleted node are removed",
        all("n-prototype" not in (node.get("deps") or []) for node in all_nodes(saved))
        and page.locator("#edgeLayer path").count() == 6
        and sum(len(node.get("deps") or []) for node in remaining_nodes) == 6,
    )
    check(
        "deleting a node updates group totals and selects the next node",
        text(page, ".progress-fraction") == "已完成 0 / 16 个节点"
        and [value.strip() for value in page.locator(".count strong").all_inner_texts()] == ["0", "0", "0", "16"]
        and page.locator("#detailTitle").input_value() == "入口设计"
        and page.evaluate("document.activeElement?.dataset.nodeId === 'n-entry'"),
    )

    # Deleting a one-node task's only node must clear its earned completion check and archive gate.
    page.locator("#newGroupBtn").click()
    page.wait_for_timeout(140)
    page.locator("#groupName").fill("节点删除测试")
    page.locator("#groupDesc").fill("验证删完节点。")
    page.locator("#groupSubmitBtn").click()
    page.wait_for_timeout(240)
    page.locator("#newTaskBtn").click()
    page.wait_for_timeout(140)
    page.locator("#taskName").fill("单点任务")
    page.locator(".template-option", has_text="只建起点").click()
    page.locator("#taskSubmitBtn").click()
    page.wait_for_timeout(240)
    page.locator("[data-set-status='done']").click()
    page.wait_for_timeout(240)
    check("the one-node task first earns its green completion check", page.locator(".nav-task-row.is-complete").count() == 1)

    page.once("dialog", lambda dialog: dialog.accept())
    page.locator("#deleteNodeBtn").click()
    page.wait_for_timeout(300)
    saved = saved_state(page)
    emptied = next(task for group in saved["groups"] for task in group["tasks"] if task["name"] == "单点任务")
    check(
        "deleting the last node gives an honest empty task and clears its completion check",
        page.locator(".map-node").count() == 0
        and page.locator("#chartStage").count() == 0
        and not page.locator("#linearPanel").is_visible()
        and page.locator(".task-check").count() == 0
        and page.locator(".nav-task-row.is-complete").count() == 0
        and "还没有节点" in text(page, ".detail-empty")
        and len(emptied["nodes"]) == 0,
    )
    page.get_by_role("button", name="任务操作：单点任务").click()
    page.wait_for_timeout(140)
    check(
        "an emptied task cannot be archived until it has completed nodes again",
        page.locator("#navMenu [data-menu-action='archive-task']").is_disabled()
        and "所有节点完成后可归档" in text(page, "#navMenu"),
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(100)

    page.locator("#mapPanel [data-open-new-node]").click()
    page.wait_for_timeout(160)
    page.locator("#nodeTitle").fill("重新开始")
    page.locator("#nodeSubmitBtn").click()
    page.wait_for_timeout(260)
    saved = saved_state(page)
    restarted = next(task for group in saved["groups"] for task in group["tasks"] if task["name"] == "单点任务")
    check(
        "an emptied task can add a fresh 待开始 node from its header",
        page.locator(".map-node").count() == 1
        and page.locator(".linear-node").count() == 1
        and page.locator("#detailTitle").input_value() == "重新开始"
        and text(page, ".status-option[aria-pressed='true']") == "待开始"
        and len(restarted["nodes"]) == 1
        and restarted["nodes"][0]["status"] == "todo",
    )
    check("no node-delete console errors", len(errors) == 0, errors)
    context.close()


def test_board_extras(browser) -> None:
    context, page, errors = fresh(browser, 1440, 900)
    check(
        "topbar replaces the copy link and avatar with one export-PDF action",
        page.locator("#exportPdf").is_visible()
        and text(page, "#exportPdf") == "导出任务看板 PDF"
        and "PDF" in (page.locator("#exportPdf").get_attribute("title") or "")
        and page.locator("#copyLink").count() == 0
        and page.locator(".avatar").count() == 0
        and page.get_by_text("复制演示链接", exact=True).count() == 0
        and page.locator(".topbar #exportPdf").count() == 1,
    )
    check(
        "the 本周重点 sentence is removed from the page",
        page.locator(".group-focus").count() == 0
        and "本周重点" not in page.locator(".page-head").inner_text()
        and "先确认埋点口径" not in page.locator("body").inner_text(),
    )
    summary = page.locator("#groupSummary")
    summary_value = "验证新用户首周激活路径，并为下一季度留存方案提供数据依据。"
    check(
        "the group summary is a directly editable textarea with the seed sentence",
        summary.evaluate("(el) => el.tagName") == "TEXTAREA"
        and summary.input_value() == "验证新用户首周激活路径，为下一季度留存方案提供依据。"
        and summary.get_attribute("aria-label") == "分组说明（可直接编辑）"
        and page.locator("label[for='groupSummary']").count() == 0,
    )
    summary.focus()
    summary.fill(summary_value)
    summary.press("Enter")
    page.wait_for_timeout(240)
    saved = saved_state(page)
    check(
        "group summary saves on Enter and updates its state and toast",
        summary.input_value() == summary_value
        and saved["groups"][0]["summary"] == summary_value
        and saved["groups"][0]["updated"] == "刚刚"
        and "分组说明已保存" in text(page, "#toast"),
    )
    page.reload()
    page.wait_for_function('document.fonts.status === "loaded"')
    page.wait_for_timeout(1000)
    check("edited group summary survives reload", page.locator("#groupSummary").input_value() == summary_value)

    colors = page.evaluate(
        """() => {
          const c = (selector, prop = 'color') => getComputedStyle(document.querySelector(selector))[prop];
          return {
            summary: document.querySelector('#groupSummary').value,
            counts: {
              done: c('.count.status-done .count-label'), doing: c('.count.status-doing .count-label'),
              blocked: c('.count.status-blocked .count-label'), todo: c('.count.status-todo .count-label')
            },
            legend: {
              done: c('.legend-item.status-done'), doing: c('.legend-item.status-doing'),
              blocked: c('.legend-item.status-blocked'), todo: c('.legend-item.status-todo')
            },
            todoSeg: c('.progress-seg.is-todo', 'backgroundColor'),
            buttons: {
              todo: [c('.status-option[data-set-status="todo"]'), c('.status-option[data-set-status="todo"]', 'backgroundColor')],
              doing: [c('.status-option[data-set-status="doing"]'), c('.status-option[data-set-status="doing"]', 'backgroundColor')],
              blocked: [c('.status-option[data-set-status="blocked"]'), c('.status-option[data-set-status="blocked"]', 'backgroundColor')],
              done: [c('.status-option[data-set-status="done"]'), c('.status-option[data-set-status="done"]', 'backgroundColor')]
            },
            todoStarFills: [...document.querySelectorAll('.map-node.status-todo .star-mark svg circle')].map((el) => el.getAttribute('fill')).filter(Boolean)
          };
        }"""
    )
    expected_counts = {
        "done": "rgb(26, 127, 71)", "doing": "rgb(168, 69, 10)",
        "blocked": "rgb(180, 35, 24)", "todo": "rgb(122, 82, 0)",
    }
    expected_legend = {
        "done": "rgb(112, 223, 156)", "doing": "rgb(255, 176, 105)",
        "blocked": "rgb(255, 146, 146)", "todo": "rgb(241, 211, 107)",
    }
    check(
        "four statuses use distinct colors: done green, doing orange, blocked red, todo yellow",
        colors["summary"] == summary_value
        and colors["counts"] == expected_counts
        and colors["legend"] == expected_legend
        and colors["todoSeg"] == "rgb(224, 189, 69)"
        and set(colors["todoStarFills"]) == {"#f1d36b", "#3a2a00"}
        and colors["buttons"]["todo"] == ["rgb(255, 255, 255)", "rgb(122, 82, 0)"]
        and colors["buttons"]["doing"] == ["rgb(168, 69, 10)", "rgb(255, 240, 222)"]
        and colors["buttons"]["blocked"] == ["rgb(180, 35, 24)", "rgb(253, 234, 231)"]
        and colors["buttons"]["done"] == ["rgb(26, 127, 71)", "rgb(237, 248, 241)"],
        colors["counts"],
    )

    page.locator("[data-set-status='done']").click()
    page.wait_for_timeout(240)
    active_colors = page.evaluate(
        """() => {
          const b = document.querySelector('.status-option[aria-pressed="true"]');
          return {background: getComputedStyle(b).backgroundColor, color: getComputedStyle(b).color,
            segment: getComputedStyle(document.querySelector('.progress-seg.is-done')).backgroundColor};
        }"""
    )
    check(
        "when 已完成 is active its button and progress segment also turn green",
        active_colors == {"background": "rgb(26, 127, 71)", "color": "rgb(255, 255, 255)", "segment": "rgb(46, 157, 97)"},
        active_colors,
    )
    page.locator("[data-set-status='todo']").click()
    page.wait_for_timeout(220)

    page.evaluate("() => { window.__printCount = 0; window.print = () => { window.__printCount += 1; }; }")
    page.locator("#exportPdf").click()
    page.wait_for_timeout(300)
    report = page.locator("#printReport")
    report_text = report.inner_text()
    export_state = {
        "printCount": page.evaluate("window.__printCount"),
        "tasks": page.locator(".print-task").count(),
        "rows": page.locator(".print-table tbody tr").count(),
        "title": "增长实验" in report_text,
        "summary": summary_value in report_text,
        "tasksInReport": all(task in report_text for task in ["新用户引导优化", "邀请有礼 2.0", "渠道归因看板"]),
        "columns": "节点 / 备注 / 工作链接" in report_text,
        "overview": "整体进度" in report_text,
        "footer": "当前分组「增长实验」" in report_text,
        "hidden": not report.is_visible(),
    }
    check(
        "export PDF builds a clean printable report of the current group and invokes printing",
        export_state == {"printCount": 1, "tasks": 3, "rows": 17, "title": True, "summary": True,
                         "tasksInReport": True, "columns": True, "overview": True, "footer": True, "hidden": True},
        export_state,
    )
    page.emulate_media(media="print")
    page.wait_for_timeout(160)
    print_state = page.evaluate(
        """() => ({report: getComputedStyle(document.querySelector('#printReport')).display,
          app: getComputedStyle(document.querySelector('.app')).display})"""
    )
    check(
        "print media hides the app and shows only the report",
        print_state["report"] == "block" and print_state["app"] == "none",
        print_state,
    )
    page.emulate_media(media="screen")
    page.wait_for_timeout(160)
    check("screen media restores the app", not report.is_visible() and page.locator(".app").is_visible())
    check("no board-extras console errors", len(errors) == 0, errors)
    context.close()


def test_circle_icons(browser) -> None:
    context, page, errors = fresh(browser, 1440, 900)
    initial = page.evaluate(
        """() => {
          const size = (sel) => {
            const box = document.querySelector(sel).getBoundingClientRect();
            return [box.width, box.height];
          };
          const marks = [...document.querySelectorAll('.star-mark')];
          const fillMap = (selector, keyOf) => Object.fromEntries([...document.querySelectorAll(selector)].map((el) => [
            keyOf(el), el.querySelector('.star-mark svg > circle').getAttribute('fill')
          ]));
          return {
            map: size('.map-node .star-mark'), count: size('.count .star-mark'), legend: size('.legend-item .star-mark'),
            option: size('.status-option .star-mark'), linear: size('.linear-marker .star-mark'),
            allCircles: marks.length > 0 && marks.every((mark) => {
              const base = mark.querySelector('svg').firstElementChild;
              return base.tagName.toLowerCase() === 'circle' && base.getAttribute('r') === '10';
            }),
            legacy: document.querySelectorAll('.hatch-diamond, .alert-glyph').length,
            legendFills: fillMap('.legend-item', (el) => [...el.classList].find((name) => name.startsWith('status-')).slice(7)),
            buttonFills: fillMap('.status-option', (el) => el.dataset.setStatus),
            markCount: marks.length
          };
        }"""
    )
    check(
        "all four status icons are circles, and larger: map 28, counts 21, legend 22, buttons 22, linear 26",
        initial["map"] == [28, 28] and initial["count"] == [21, 21] and initial["legend"] == [22, 22]
        and initial["option"] == [22, 22] and initial["linear"] == [26, 26]
        and initial["allCircles"] and initial["legacy"] == 0 and initial["markCount"] >= 24,
        {key: value for key, value in initial.items() if key not in ("legendFills", "buttonFills")},
    )
    check(
        "legend circles use the night fills and buttons use paper fills, all four states distinct",
        initial["legendFills"] == {"done": "#70df9c", "doing": "#ffb069", "blocked": "#ff9292", "todo": "#f1d36b"}
        and initial["buttonFills"] == {"todo": "#f1d36b", "doing": "#a8450a", "blocked": "#b42318", "done": "#1a7f47"},
        initial["legendFills"],
    )

    fills = {}
    for status in ["doing", "blocked", "done"]:
        page.locator('.map-node[data-node-id="n-align"]').click()
        page.wait_for_timeout(120)
        page.locator(f"[data-set-status='{status}']").click()
        page.wait_for_timeout(200)
        fills[status] = page.locator('.map-node[data-node-id="n-align"] .star-mark svg > circle').first.get_attribute("fill")
    check(
        "the same circular mark turns orange, red and green with the changed node state",
        fills == {"doing": "#ffb069", "blocked": "#ff9292", "done": "#70df9c"},
        fills,
    )
    page.locator('.map-node[data-node-id="n-interview"]').click()
    page.wait_for_timeout(120)
    page.locator("[data-set-status='doing']").click()
    page.wait_for_timeout(200)
    page.locator('.map-node[data-node-id="n-prototype"]').click()
    page.wait_for_timeout(120)
    page.locator("[data-set-status='blocked']").click()
    page.wait_for_timeout(200)
    page.locator('.view-btn[data-view="list"]').click()
    page.wait_for_timeout(260)
    badges = page.evaluate(
        """() => {
          const items = [...document.querySelectorAll('.status-badge')].filter((el) => el.getBoundingClientRect().width > 0);
          const marks = items.flatMap((el) => [...el.querySelectorAll('.star-mark')]);
          return {
            kinds: [...new Set(items.map((el) => [...el.classList].find((name) => name.startsWith('status-') && name !== 'status-badge').slice(7)))].sort(),
            widths: [...new Set(marks.map((mark) => mark.getBoundingClientRect().width))],
            circles: marks.length > 0 && marks.every((mark) => {
              const base = mark.querySelector('svg').firstElementChild;
              return base.tagName.toLowerCase() === 'circle' && base.getAttribute('r') === '10';
            }),
            legacy: document.querySelectorAll('.hatch-diamond, .alert-glyph').length
          };
        }"""
    )
    check(
        "list status badges carry larger 18px circular icons for green, orange, red and yellow",
        badges["kinds"] == ["blocked", "doing", "done", "todo"] and badges["widths"] == [18]
        and badges["circles"] and badges["legacy"] == 0,
        badges,
    )
    check("no circular-icon desktop console errors", len(errors) == 0, errors)
    context.close()

    context, page, errors = fresh(browser, 390, 844)
    mobile = page.evaluate(
        """() => {
          const size = (sel) => Math.round(document.querySelector(sel).getBoundingClientRect().width);
          return {map: size('.map-node .star-mark'), count: size('.count .star-mark'), option: size('.status-option .star-mark'),
            linear: size('.linear-marker .star-mark'), scroll: document.documentElement.scrollWidth, inner: innerWidth};
        }"""
    )
    check(
        "mobile keeps the larger circles: map 26, counts 18, buttons 22, linear 26, no overflow",
        mobile == {"map": 26, "count": 18, "option": 22, "linear": 26, "scroll": 390, "inner": 390},
        mobile,
    )
    check("no circular-icon mobile console errors", len(errors) == 0, errors)
    context.close()


def test_mobile(browser) -> None:
    context, page, errors = fresh(browser, 390, 844)
    check("mobile has no horizontal overflow", page.evaluate("document.documentElement.scrollWidth === innerWidth"))
    mobile_gutters = page.evaluate(
        """() => {
          const main = getComputedStyle(document.querySelector('main'));
          const top = getComputedStyle(document.querySelector('.topbar'));
          return {left: parseFloat(main.paddingLeft), right: parseFloat(main.paddingRight),
            topLeft: parseFloat(top.paddingLeft), topRight: parseFloat(top.paddingRight)};
        }"""
    )
    check(
        "mobile side safe areas are roomier again, with more on the left and matching topbar alignment",
        11.5 <= mobile_gutters["left"] <= 12.5
        and 9.5 <= mobile_gutters["right"] <= 10.5
        and mobile_gutters["left"] > mobile_gutters["right"]
        and abs(mobile_gutters["topLeft"] - mobile_gutters["left"]) < 0.1
        and abs(mobile_gutters["topRight"] - mobile_gutters["right"]) < 0.1,
        mobile_gutters,
    )
    check("mobile shows the linear strip below the map", page.locator("#linearPanel").is_visible() and page.locator(".linear-node").count() == 8)
    check(
        "mobile linear strip begins with the selected first todo node",
        page.locator(".linear-step.is-selected .linear-label").inner_text() == "需求对齐"
        and page.locator(".linear-step.is-selected .linear-created").inner_text() == "创建 2026-12-14 09:00"
        and page.locator(".linear-step.is-selected .linear-status-time").inner_text() == "更改 2026-12-14 09:00",
    )
    check(
        "linear strip scrolls inside its own panel on mobile",
        page.evaluate("document.querySelector('#linearPanel .linear-scroll').scrollWidth > document.querySelector('#linearPanel .linear-scroll').clientWidth")
        and page.evaluate("document.documentElement.scrollWidth === innerWidth"),
    )
    initial_linear = page.evaluate(
        """() => {
          const scroll = document.querySelector('#linearPanel .linear-scroll');
          const step = document.querySelector('#linearPanel .linear-step.is-selected');
          const sr = scroll.getBoundingClientRect(), pr = step.getBoundingClientRect();
          const nav = document.querySelector('.linear-nav');
          return {left: scroll.scrollLeft, inside: pr.left >= sr.left - 1 && pr.right <= sr.right + 1,
            navVisible: !nav.hidden && nav.getBoundingClientRect().width > 0, pageY: scrollY,
            prevDisabled: document.querySelector('[data-linear-scroll="prev"]').disabled,
            nextDisabled: document.querySelector('[data-linear-scroll="next"]').disabled};
        }"""
    )
    check(
        "narrow linear strip exposes arrows and keeps the selected node in view",
        initial_linear["left"] == 0 and initial_linear["inside"] and initial_linear["navVisible"]
        and initial_linear["prevDisabled"] and not initial_linear["nextDisabled"] and initial_linear["pageY"] == 0,
        initial_linear,
    )
    page.locator('[data-linear-scroll="next"]').click()
    page.wait_for_timeout(500)
    check(
        "linear arrows scroll only inside the strip",
        page.evaluate("document.querySelector('#linearPanel .linear-scroll').scrollLeft") > 0
        and page.evaluate("document.documentElement.scrollWidth === innerWidth"),
    )
    check(
        "closed mobile rail is inert and hidden from assistive tech",
        page.locator("#rail").get_attribute("inert") is not None and page.locator("#rail").get_attribute("aria-hidden") == "true",
    )
    page.locator("#menuBtn").click()
    page.wait_for_timeout(350)
    check(
        "mobile rail opens with stacked actions, task tree and managed focus",
        page.evaluate("document.body.classList.contains('rail-open')")
        and page.locator(".shell").get_attribute("inert") is not None
        and page.locator("#rail #newTaskBtn").is_visible()
        and page.locator("#rail #newGroupBtn").is_visible()
        and page.locator(".nav-task").count() == 8
        and page.evaluate("document.activeElement?.id === 'railClose'"),
    )
    page.locator(".nav-task", has_text="青禾保险数据迁移").click()
    page.wait_for_timeout(360)
    first_mobile_node = page.locator(".map-node").first.locator(".node-title").inner_text()
    check(
        "nav task closes overlay, switches task and restores focus",
        text(page, "#groupTitle") == "客户交付"
        and text(page, ".map-task-name") == "青禾保险数据迁移"
        and page.locator("#detailTitle").input_value() == first_mobile_node
        and not page.evaluate("document.body.classList.contains('rail-open')")
        and page.locator(".shell").get_attribute("inert") is None
        and page.evaluate("document.activeElement?.id === 'menuBtn'"),
    )

    drag_node = page.locator('.map-node[data-node-id="mg-rehearsal"]')
    drag_node.scroll_into_view_if_needed()
    before_style = drag_by(page, drag_node, -26, 22)
    check(
        "touch-width drag stores a mobile-layout position",
        page.locator('.map-node[data-node-id="mg-rehearsal"]').get_attribute("style") != before_style
        and page.locator("#detailTitle").input_value() == "演练迁移",
    )
    saved = saved_state(page)
    saved_rehearsal = node_by_id(saved, "mg-rehearsal")
    check(
        "mobile drag position is stored separately",
        isinstance(saved_rehearsal["pos"].get("m"), list) and len(saved_rehearsal["pos"]["m"]) == 2,
    )
    check(
        "narrow linear strip re-centers the newly selected node",
        page.evaluate(
            """() => {
              const scroll = document.querySelector('#linearPanel .linear-scroll');
              const step = document.querySelector('#linearPanel .linear-step.is-selected');
              const sr = scroll.getBoundingClientRect(), pr = step.getBoundingClientRect();
              return pr.left >= sr.left - 1 && pr.right <= sr.right + 1;
            }"""
        ),
    )

    page.locator(".map-node", has_text="演练迁移").click()
    page.wait_for_timeout(650)
    check(
        "mobile node selection scrolls to the editable card",
        page.locator("#detailTitle").input_value() == "演练迁移"
        and page.evaluate("document.activeElement?.id === 'detailPanel'")
        and page.evaluate("scrollY > 100"),
    )
    status_boxes = [button.bounding_box() for button in page.locator(".status-option").all()]
    check(
        "mobile direct status control stays on one row inside the screen",
        len(status_boxes) == 4
        and all(box and box["x"] >= 0 and box["x"] + box["width"] <= 390 for box in status_boxes)
        and len({round(box["y"]) for box in status_boxes if box}) == 1
        and stamp_ok(text(page, ".status-updated")),
    )
    title = page.locator("#detailTitle")
    title.focus()
    title.fill("迁移演练")
    title.press("Enter")
    page.wait_for_timeout(200)
    check(
        "mobile inline title edit reaches star map and linear strip",
        title.input_value() == "迁移演练"
        and page.locator('.map-node[data-node-id="mg-rehearsal"] .node-title').inner_text() == "迁移演练"
        and page.locator('.linear-node[data-linear-node="mg-rehearsal"] .linear-label').inner_text() == "迁移演练",
    )
    mobile_stamp_before_remark = text(page, ".status-updated")
    remark = page.locator("#nodeDescInput")
    remark.focus()
    remark.fill("手机端备注已更新。")
    remark.press("Tab")
    page.wait_for_timeout(200)
    check(
        "mobile 备注 saves directly without touching status time",
        remark.input_value() == "手机端备注已更新。"
        and "已保存" in text(page, "#inlineEditState")
        and text(page, ".status-updated") == mobile_stamp_before_remark
        and node_by_id(saved_state(page), "mg-rehearsal")["desc"] == "手机端备注已更新。",
    )
    check("mobile card has no separate edit or note button", page.get_by_role("button", name="编辑节点").count() == 0 and page.get_by_role("button", name="添加备注").count() == 0)

    page.locator(".view-btn[data-view='list']").click()
    page.wait_for_timeout(250)
    check(
        "mobile list swaps the wide table for stacked rows and hides linear strip",
        page.locator(".mobile-node-list").is_visible()
        and not page.locator(".list-scroll").is_visible()
        and not page.locator("#linearPanel").is_visible()
        and page.locator(".ml-node-btn").count() == 9
        and page.evaluate("document.documentElement.scrollWidth === innerWidth"),
    )
    page.locator(".ml-node-btn", has_text="首批回访").click()
    page.wait_for_timeout(550)
    check(
        "mobile list selects node and task in the shared editable card",
        page.locator("#detailTitle").input_value() == "首批回访"
        and page.locator(".ml-node.is-selected .ml-title").inner_text() == "首批回访",
    )

    page.locator("#menuBtn").click()
    page.wait_for_timeout(350)
    page.locator("#rail #newTaskBtn").click()
    page.wait_for_timeout(260)
    dialog_box = page.locator("#taskDialog").bounding_box()
    check(
        "mobile new-task dialog fits the viewport",
        page.locator("#taskDialog").evaluate("(dialog) => dialog.open")
        and dialog_box is not None
        and dialog_box["x"] >= 0
        and dialog_box["x"] + dialog_box["width"] <= 390
        and dialog_box["height"] <= 844,
    )
    page.locator("#taskDialog [data-close-dialog]").first.click()
    page.wait_for_timeout(120)
    page.locator("#rail #newGroupBtn").click()
    page.wait_for_timeout(220)
    group_box = page.locator("#groupDialog").bounding_box()
    check(
        "mobile add-group dialog fits the viewport",
        page.locator("#groupDialog").evaluate("(dialog) => dialog.open")
        and group_box is not None
        and group_box["x"] >= 0
        and group_box["x"] + group_box["width"] <= 390
        and group_box["height"] <= 844,
    )
    page.locator("#groupDialog [data-close-dialog]").first.click()
    page.wait_for_timeout(100)
    check("no mobile console errors", len(errors) == 0, errors)
    context.close()


def test_responsive(browser) -> None:
    for width, height in [(1920, 1080), (1440, 900), (1024, 900), (768, 1024), (390, 844), (360, 800), (320, 720)]:
        context, page, errors = fresh(browser, width, height)
        layout = page.evaluate(
            """() => {
              const nodes = [...document.querySelectorAll('.map-node')];
              const stage = document.querySelector('#chartStage').getBoundingClientRect();
              const issues = [];
              nodes.forEach((node, index) => {
                const rect = node.getBoundingClientRect();
                if (rect.left < stage.left - 1 || rect.right > stage.right + 1 || rect.top < stage.top - 1 || rect.bottom > stage.bottom + 1) issues.push('bounds');
                for (const other of nodes.slice(index + 1)) {
                  const next = other.getBoundingClientRect();
                  const overlapX = Math.min(rect.right, next.right) - Math.max(rect.left, next.left);
                  const overlapY = Math.min(rect.bottom, next.bottom) - Math.max(rect.top, next.top);
                  if (overlapX > 0 && overlapY > 0) issues.push('overlap');
                }
              });
              const linear = document.querySelector('#linearPanel').getBoundingClientRect();
              if (linear.width < 100 || linear.right > innerWidth + 1) issues.push('linear');
              const timeLabels = [...document.querySelectorAll('.linear-created, .linear-status-time')];
              if (timeLabels.some(el => el.scrollWidth > el.clientWidth + 1)) issues.push('time-label-clipped');
              return { issues, overflows: document.documentElement.scrollWidth > innerWidth + 1 };
            }"""
        )
        check(
            f"{width}x{height} layout stays clean",
            not layout["issues"] and not layout["overflows"] and len(errors) == 0,
            f"issues={layout['issues']} overflow={layout['overflows']} errors={errors}",
        )
        context.close()


def test_adaptive(browser) -> None:
    metrics = {}
    for width, height in [(1920, 1080), (1440, 900), (1024, 900)]:
        context, page, errors = fresh(browser, width, height)
        metrics[width] = page.evaluate(
            """() => ({
              rail: document.querySelector('#rail').getBoundingClientRect().width,
              detail: document.querySelector('#detailPanel').getBoundingClientRect().width,
              title: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize),
              stage: document.querySelector('#chartStage').getBoundingClientRect().height,
              info: window.innerWidth,
              stacked: (() => {
                const m = document.querySelector('#mapPanel').getBoundingClientRect();
                const l = document.querySelector('#linearPanel').getBoundingClientRect();
                const d = document.querySelector('#detailPanel').getBoundingClientRect();
                return l.top >= m.bottom - 1 && d.top >= l.bottom - 1 && Math.abs(d.left - m.left) < 2;
              })()
            })"""
        )
        context.close()
    big, mid, small = metrics[1920], metrics[1440], metrics[1024]
    check(
        "components scale fluidly up with the viewport (rail, detail, title, stage)",
        big["rail"] > mid["rail"] and big["detail"] > mid["detail"] and big["title"] > mid["title"] and big["stage"] > mid["stage"],
        metrics,
    )
    check(
        "narrow desktop keeps the single-column stacked layout",
        small["stacked"] and small["detail"] > 700,
        small,
    )


def main() -> int:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=chrome_path(), headless=True)
        test_desktop(browser)
        test_archive(browser)
        test_node_delete(browser)
        test_board_extras(browser)
        test_circle_icons(browser)
        test_mobile(browser)
        test_responsive(browser)
        test_adaptive(browser)
        browser.close()
    failed = [item for item in CHECKS if not item[1]]
    print(f"\nSUMMARY: {len(CHECKS) - len(failed)} / {len(CHECKS)} checks passed")
    if failed:
        for name, _, detail in failed:
            print("FAILED:", name, detail)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
