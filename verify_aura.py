import os
import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        # iPhone 12/13/14 Pro viewport
        device = p.devices['iPhone 12']
        browser = await p.chromium.launch()
        context = await browser.new_context(
            **device,
        )
        page = await context.new_page()

        # Load the local index.html file
        file_path = os.path.abspath("index.html")
        url = f"file://{file_path}"
        print(f"Loading {url}")
        await page.goto(url)

        # Verification steps
        print("Verifying Header Elements...")

        # Check Search Bar
        search_input = page.locator(".search-input")
        if await search_input.is_visible():
            print("✅ Search bar is visible")
        else:
            print("❌ Search bar is MISSING")

        # Check Notification Icon
        notif_icon = page.locator(".notification-icon svg")
        if await notif_icon.is_visible():
            print("✅ Notification icon is visible")
        else:
            print("❌ Notification icon is MISSING")

        # Check Pills
        pills = page.locator(".pill")
        count = await pills.count()
        print(f"Found {count} pills")
        if count == 5:
            print("✅ Correct number of pills found")
        else:
            print(f"❌ Expected 5 pills, found {count}")

        # Interact with Pills
        print("Testing Interaction...")
        # "City" should be active initially
        city_pill = page.locator(".pill[data-target='city']")
        if "active" in await city_pill.get_attribute("class"):
             print("✅ 'City' pill is initially active")
        else:
             print("❌ 'City' pill is NOT active")

        # Click 'Global'
        global_pill = page.locator(".pill[data-target='global']")
        await global_pill.click()

        # Check if 'Global' is now active
        if "active" in await global_pill.get_attribute("class"):
             print("✅ 'Global' pill is active after click")
        else:
             print("❌ 'Global' pill is NOT active after click")

        # Take Screenshot
        screenshot_path = "aura_mobile_preview.png"
        await page.screenshot(path=screenshot_path)
        print(f"Screenshot saved to {screenshot_path}")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
