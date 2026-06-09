import {test, expect} from '@playwright/test';

test('tc1', async({page})=>{

    await page.goto("https://playwright.dev/docs/writing-tests");
    await expect(page).toHaveTitle("Playwright");
    console.log('tc1 printed');
});

test('Run only this test', async({page})=>{

    console.log("test method will run only");
});

test.skip('skip this test', async({page})=>{

    console.log("test method is skipped");

});

test.describe('Grouping of tests', ()=>{

    test('first test', async({page})=>{

        console.log("First test");
    });

    test('Second test', async({page})=>{
        console.log("Second test");
    });
});

test('tc2', async({page})=>{

    console.log('tc2 executed');
});

