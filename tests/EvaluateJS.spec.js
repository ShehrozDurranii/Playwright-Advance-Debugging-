import {test, expect} from '@playwright/test';

//evaluate() : let us run the javascript inside the browser (normally js run outside the browser due to nodejs) which have then direct access to DOM - we need it to access DOM to get data from page i-e: attributes, innerHTML etc

test('evaluate JavaScript', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Execute JavaScript in browser context
    const result = await page.evaluate(() => {
      return document.querySelector('h4').textContent;
    });
    
    console.log('Evaluated result:', result);
  });