import os
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(
            viewport={'width': 390, 'height': 844},
            device_scale_factor=3,
            is_mobile=True,
            has_touch=True
        )
        page = context.new_page()

        # Open the local file
        file_path = os.path.abspath('index.html')
        page.goto(f'file://{file_path}')

        # Verify elements
        header = page.locator('.app-header')
        search_bar = page.locator('.search-input')
        notification_btn = page.locator('.notification-btn')
        area_selector = page.locator('.area-selector')

        if header.is_visible():
            print("PASS: Header is visible")
        else:
            print("FAIL: Header is not visible")

        if search_bar.is_visible():
            print("PASS: Search bar is visible")
        else:
            print("FAIL: Search bar is not visible")

        if notification_btn.is_visible():
            print("PASS: Notification button is visible")
        else:
            print("FAIL: Notification button is not visible")

        if area_selector.is_visible():
            print("PASS: Area selector is visible")
        else:
            print("FAIL: Area selector is not visible")

        # Take screenshot
        output_path = os.path.abspath('verification/aura_mobile.png')
        page.screenshot(path=output_path)
        print(f"Screenshot saved to {output_path}")

        browser.close()

if __name__ == '__main__':
    run()
