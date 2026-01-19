import {test, expect} from '@playwright/test';

//simple take a screenshot on test failure and save it in relative location to the current directory

test('screenshot on failure', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    try {
      await page.click('#non-existent-button', { timeout: 5000 });
    } catch (error) {
      // Take screenshot on error
      await page.screenshot({ path: 'screenshots/error-screenshot.png' });
      throw error;
    }
  });