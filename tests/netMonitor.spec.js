import {test, expect} from '@playwright/test';

//Simply the on() is also used here that listen to events i-e: request and response - In both cases when the event is triggered it returns an object for either REQUEST or RESPONSE that we further filter for details with .status, .method etc

test('network monitoring', async ({ page }) => {
    // Monitor network requests
    page.on('request', request => {
      console.log('Request:', request.method(), request.url());
    });
    
    page.on('response', response => {
      console.log('Response:', response.status(), response.url());
    });
    
    await page.goto('https://www.saucedemo.com/');
  });