from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Load the index.html file
        page.goto(f"file://{os.path.abspath('index.html')}")

        # Verify Header Elements
        header = page.locator('.app-header')
        if not header.is_visible():
            print("Error: Header is not visible.")
            exit(1)

        search_input = page.locator('input[type="search"]')
        if not search_input.is_visible():
            print("Error: Search input is not visible.")
            exit(1)

        area_selector = page.locator('#area-select')
        if not area_selector.is_visible():
            print("Error: Area selector is not visible.")
            exit(1)

        notification_btn = page.locator('.notification-btn')
        if not notification_btn.is_visible():
            print("Error: Notification button is not visible.")
            exit(1)

        # Verify Feed Content
        # Wait for the feed to populate (should be instant with local JS, but good practice)
        page.wait_for_selector('.post-card')
        posts = page.locator('.post-card')
        count = posts.count()
        if count == 0:
            print("Error: No posts rendered in the feed.")
            exit(1)

        print(f"Success: Header elements verified and {count} posts rendered.")

        # Take a screenshot
        page.screenshot(path="aura_screenshot.png")
        print("Screenshot saved to aura_screenshot.png")

        browser.close()

if __name__ == "__main__":
    run()
