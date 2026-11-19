import {Browser, chromium, Page, test} from '@playwright/test';

test('Multiple browser test',async ()=>{
    let browser: Browser = await chromium.launch({headless:false,channel:'chrome'})
    let page :Page= await browser.newPage()
    await page.goto('http://www.google.com')
    let title=page.title()
    console.log(title)
    let appURL = page.url()
    console.log(appURL)
})