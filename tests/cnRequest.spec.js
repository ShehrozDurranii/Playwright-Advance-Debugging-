import {test, expect} from '@playwright/test';

test('count network requests', async ({ page }) => {
    const requests = [];
    
    page.on('request', request => {
      requests.push(request.url());
    });
    
    await page.goto('https://www.saucedemo.com/');

     //Pause here until the page reaches a specific load state, 'networkidle' is passed as a parameter which means 'wait until the no network request for a specific time - hence page fully loaded'
    await page.waitForLoadState('networkidle');
    
    console.log(`Total requests: ${requests.length}`);
    expect(requests.length).toBeLessThan(50); // Should have reasonable number of requests
  });