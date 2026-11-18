import {test, expect} from '@playwright/test';

test('open', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    expect(await page.title()).toBe('Fast and reliable end-to-end testing for modern web apps | Playwright');
})