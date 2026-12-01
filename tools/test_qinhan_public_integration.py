"""Exercise the patched Qinhan loader in the published gallery page."""

from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
URL = "https://aikingtai-ctrl.github.io/jintai-history-image-library/index.html"
ID = "HF-20261015-0013"
GATE_HASH = "6e95ff3e55611d24803014d9de77b401f191f198f9372577e58f9aa2e51771d3"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page(viewport={"width": 1400, "height": 900})
    page.add_init_script(f"localStorage.setItem('jt_gate','{GATE_HASH}')")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def skip_data_shards(route):
        response = route.fetch()
        body = response.text()
        marker = "\r\nloadAll();\r\n" if "\r\nloadAll();\r\n" in body else "\nloadAll();\n"
        assert body.count(marker) == 1
        route.fulfill(response=response, body=body.replace(marker, "\n// data loader skipped by test\n"))

    page.route("**/jintai-history-image-library/index.html*", skip_data_shards)
    page.route("**/jintai-history-image-library/qinhan-live.js*", lambda route: route.fulfill(
        status=200,
        content_type="application/javascript",
        body=(ROOT / "qinhan-live.js").read_text(encoding="utf-8"),
    ))
    page.route("https://api.github.com/**", lambda route: route.fulfill(status=403, body='{"message":"rate limit exceeded"}'))
    page.goto(URL, wait_until="domcontentloaded", timeout=30000)
    page.wait_for_function("id => !!window.JINTAI_QINHAN_IMAGES?.[id]", arg=ID, timeout=30000)
    page.evaluate("id => {list=[{id,title:'秦汉原图入口核验',era:'秦汉',kind:'人物',brief:'测试卡'}];page=0;render()}", ID)
    button = page.locator("#grid .history-preview-button")
    assert button.count() == 1
    assert "查看原图" in button.get_attribute("aria-label")
    button.click()
    page.wait_for_function("id => document.querySelector('#hlbRaw')?.href === window.JINTAI_QINHAN_IMAGES[id].original", arg=ID, timeout=30000)
    assert not errors, errors
    print("qinhan public page + patched loader + GitHub API 403: PASS")
    browser.close()
