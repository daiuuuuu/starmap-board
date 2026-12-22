/*
 * 星图共享看板的公开配置（会随页面一起进入 GitHub Pages）。
 *
 * 静态演示：apiBase 留空即可，页面继续用浏览器本地存储。
 * 共享看板：把 apiBase 改成你电脑后端经 HTTPS 隧道暴露的地址，例如
 *   apiBase: "https://<你的隧道地址>.trycloudflare.com"
 * 不需要在这里写访问密钥：秘密放在分享链接的 #key=… 里，不会发送给 GitHub。
 */
window.STARMAP_CONFIG = {
  apiBase: "https://determined-parallel-dividend-restrictions.trycloudflare.com"
};
