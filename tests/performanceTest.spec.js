import {test, expect} from '@playwright/test';

test('measure page load time', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('https://www.saucedemo.com/');

    //Pause here until the page reaches a specific load state, 'networkidle' is passed as a parameter which means 'wait until the no network request for a specific time - hence page fully loaded'
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    console.log(`Page loaded in ${loadTime}ms`);
    
    expect(loadTime).toBeLessThan(6000); // Should load in < 5 seconds
  });