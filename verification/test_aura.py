import os
from playwright.sync_api import sync_playwright, expect

def test_aura_layout():
    with sync_playwright() as p:
        # Launch browser
        browser = p.chromium.launch(headless=True)

        # Configure context for mobile (iPhone 12 Pro approx)
        # Using a preset would be easier, but memory says:
        # "Automated layout verification for mobile-first compliance uses a Playwright context with a viewport of 390x844... device scale factor of 3, is_mobile=True, and has_touch=True."
        # Memory also says: "When configuring a Playwright context using a preset device... do not explicitly pass arguments already defined in the preset"
        # I'll manually configure it to be safe and precise with the memory instructions.
        context = browser.new_context(
            viewport={'width': 390, 'height': 844},
            device_scale_factor=3,
            is_mobile=True,
            has_touch=True
        )

        page = context.new_page()

        # Load the page
        file_path = os.path.abspath('index.html')
        page.goto(f'file://{file_path}')

        # Check title
        expect(page).to_have_title("Aura")

        # Check header visibility
        header = page.locator('.app-header')
        expect(header).to_be_visible()

        # Check search bar
        search_input = page.locator('.search-input')
        expect(search_input).to_be_visible()

        # Check notification icon
        heart_icon = page.locator('.heart-icon')
        expect(heart_icon).to_be_visible()

        # Check area selector pills
        pills = page.locator('.pill')
        expect(pills.first).to_be_visible()
        # Check specific text
        expect(pills.first).to_have_text("City")

        # Take screenshot
        screenshot_path = os.path.abspath('verification/aura_mobile.png')
        page.screenshot(path=screenshot_path)
        print(f"Screenshot saved to {screenshot_path}")

        browser.close()

if __name__ == "__main__":
    test_aura_layout()
