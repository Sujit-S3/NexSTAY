"""User-facing interactions against real static entry point, no fake booking."""
from playwright.sync_api import sync_playwright, expect
with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={"width": 1366, "height": 900})
    try:
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto("http://127.0.0.1:8000/", wait_until="domcontentloaded")
        cards = page.locator("[data-stay-modal-id]")
        expect(cards).to_have_count(6)
        page.locator("[data-category-filter=wellness]").click()
        expect(cards).to_have_count(2)
        page.locator("[data-wishlist-id]").first.click()
        assert page.evaluate("JSON.parse(localStorage.getItem('nexstay-saved-stays')).length") == 1
        cards.first.click()
        expect(page.locator("#stayDetailsModal")).to_be_visible()
        # Bootstrap ignores dismissal during its fade transition. Wait for its
        # focus trap to activate (shown.bs.modal), then exercise Escape.
        expect(page.locator("#stayDetailsModal")).to_be_focused()
        page.keyboard.press("Escape")
        expect(page.locator("#stayDetailsModal")).not_to_be_visible()
        page.locator("[data-category-filter=all]").click()
        expect(cards).to_have_count(6)
        assert not errors, errors
        page.set_viewport_size({"width": 390, "height": 844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        print("Real browser filters, wishlist, modal, mobile width passed.")
    finally:
        browser.close()
