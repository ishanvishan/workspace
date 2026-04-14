const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.jCVZJVy2dmruaBM1D821rIkgrzbweE4KzykS8v2uiPwWUUVhHSiv1A.Ppcb5NEVCfdFkMQb.8RkOdbUsnDbAXy1vVZN844Bl035O8xKuT4zbRmzO6TV038XzA7eOENLwkAT-b3cz1n4WN6I-k1WFnS2beQ9XQfsafV0ol1QTjgwtuowkerP-EDvM5kvYOFzL798tLF8MDpvyuWgnvGsJyeg2ex1SuJEbRHKdToftohhNGew5n8wrcvp4eELiItiTKHhmNA_SAKuBd_sI9s0d2AsUoBkwuCq5aIOFxt7PrqgQ--6DpUiprn3tuWV34W7klXKObhf5kSCYxmwjO5CJ6WJhcH4R8woFJGz-I-CNpFDWf9uwMENI7bj84_UkFULsk7nGHHeigweygvJfyF1lLKLB6T2BeQ3tGyYFBaEVyUcviPtztNWhqXbuhw0t4lIrxrOOQFrs7Usc5G_tCD_xwje6i14hT91VFW1MAf35r0PJ2fPcm0bi7-altP0uoTsZGOJiQ0Fh.WjXO5ZoTHCrLdf9JORTXng'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to login
  await page.goto('https://x.com/login');
  await page.waitForTimeout(8000);
  
  console.log('Page loaded, looking for login form...');
  
  // Take initial screenshot
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_before_login.png' });
  
  // Try to find and fill in the username field
  try {
    // Look for username input (could be different selectors)
    const usernameSelectors = [
      'input[name="text"]',
      'input[autocomplete="username"]',
      'input[type="text"]',
      '[data-testid="ocfEnterTextTextInput"]'
    ];
    
    let usernameInput = null;
    for (const selector of usernameSelectors) {
      usernameInput = await page.$(selector);
      if (usernameInput) {
        console.log('Found username input with selector:', selector);
        break;
      }
    }
    
    if (usernameInput) {
      await usernameInput.fill('shayanmo');
      await page.waitForTimeout(1000);
      
      // Look for Next button
      const nextButton = await page.$('text=Next') || await page.$('button[type="submit"]') || await page.$('[role="button"]');
      if (nextButton) {
        await nextButton.click();
        await page.waitForTimeout(3000);
      }
      
      // Look for password field
      const passwordSelectors = [
        'input[name="password"]',
        'input[autocomplete="current-password"]',
        'input[type="password"]'
      ];
      
      let passwordInput = null;
      for (const selector of passwordSelectors) {
        passwordInput = await page.$(selector);
        if (passwordInput) {
          console.log('Found password input with selector:', selector);
          break;
        }
      }
      
      if (passwordInput) {
        await passwordInput.fill('ShaAgency123!');
        await page.waitForTimeout(1000);
        
        // Look for Log in button
        const loginButton = await page.$('text=Log in') || await page.$('button[type="submit"]');
        if (loginButton) {
          await loginButton.click();
          await page.waitForTimeout(5000);
        }
      }
    }
    
    // Take screenshot after login attempt
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_after_login.png' });
    
    // Get page info
    const title = await page.title();
    const url = page.url();
    console.log('Title after login attempt:', title);
    console.log('URL after login attempt:', url);
    
    // Check if login was successful
    if (url.includes('home') || url.includes('x.com/home')) {
      console.log('Login successful!');
    } else {
      console.log('Login may have failed or requires additional verification.');
    }
    
  } catch (error) {
    console.error('Error during login:', error);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_error.png' });
  }
  
  await browser.close();
})();
