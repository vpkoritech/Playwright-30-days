import {test, expect} from '@playwright/test';

test('open', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    //expect(await page.title()).toBe('Fast and reliable end-to-end testing for modern web apps | Playwright');
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
})

test('get started link',async ({page})=>{
    await page.goto('https://playwright.dev/')
    await page.getByRole('link',{name:'Get started'}).click()
    await expect(page.getByRole('heading',{name:'Installation'})) 
    await page.waitForTimeout(2000)
})