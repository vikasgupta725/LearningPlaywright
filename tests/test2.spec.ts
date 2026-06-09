import {test, expect} from '@playwright/test';

test.beforeEach('Test precondition', async({page})=>{

    console.log("test precondition executed");
});

test.afterEach('Test teardown', async({page})=>{

    console.log("test teardown executed");
});
test('Verify page url',async({page})=>{

    await page.goto("https://playwright.dev/docs/writing-tests");
    let url: string = page.url();
    console.log("URL:", url);
    await expect(page).toHaveURL(/playwright.dev/);
    console.log("tc1 passed");

 });