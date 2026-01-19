import { test, expect } from '@playwright/test';

//Imagine a test that runs without any error and seems to be error free but we face sometime issues like Locator is not visible or something related, but the main question is WHY NOT VISIBLE?

//And this is where debugging come in, We run our test in Debug Mode i-e: npx playwright test --debug
//After the test runs in debug mode: 

//1. Browser opens in headed mode

//2. Test pauses: The test does NOT continue automatically, It waits for our instruction

//3. Playwright Inspector pops up: When the test pauses the playwright opens a dedicated window which is basically a control panel called playwright inspector, From this window we can control the steps and pauses 

//4. Execution stops at the first step: Means that it disrupt the normal execution flow and it stops after each step (playwright command i-e: goto, fill, click etc) which give us a full control over every single action and we can easily fix the broken selectors, timing issues and Missing elements etc

test.describe('Debugging techiques', ()=>{

test('Pause Execution', async ({page}) => {

await page.goto('https://www.saucedemo.com/');
//playwright will pause the execution where the pause is inserted, otherwise it pauses the execution on the first action
//await page.pause();

await page.fill('#user-name', 'standard_user' );
await page.fill('#password', 'secret_sauce' );
await page.click('#login-button');

});



});