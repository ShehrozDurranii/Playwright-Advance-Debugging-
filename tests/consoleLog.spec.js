 import {test, expect} from '@playwright/test';

 test('console logging', async ({ page }) => {
    // on() is used to Listen to "console" events
    // When the html loads on the client(browser) side and it console error or any message that only display on browser's console - To display the same browser's console message in Nodejs terminal we need to bridge them, and that is actually we are doing here:

    //An event on the page is listening for console message which return an object when triggered and we extract just text from the retured object using .text()
    
    page.on('console', async (msg) => {
        
        console.log('Browser console:', msg.text())

    });
                
            await page.goto('https://www.saucedemo.com/');
            await page.fill('#user-name', 'standard_user' );
            await page.fill('#password', 'secret_sauce' );
            await page.click('#login-button');

    
    
       const title = await page.title();
       console.log('Page title:', title);
       
  });