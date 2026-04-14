const { chromium } = require('playwright-core');

(async () => {
  console.log('Connecting to Browserbase...');
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.Ubu_ZNJAHXixx56LPl4Cf6w-OQqTOGGOpjNqA6sKGq0J2mEFZCnUVw.1ayvz86LB_WMzCke.IEa1yWNN2HutNXitoHUCBwTGOouIEfcTtCMk6RxxKtVS6LvwmByyjTLKmMJVxGKihwPy1Dgzpbsxag7DDOK4M06wbRHu05VZtQ0yf6VZyYcdsoKcyPzREab9TAMe-9D5qPzBIwHaiwU-TP0iSHAyTj43XV5OjGneUDtLxefXVExf4jy-CFLnKFZgFAGkfDzkUnBCNDW04Bb-gQS2YwtTa7UEzHlMo9etJrtjOfVFA0WPCRFE6NJkgkYPN4L2t6jQGaRbA8zdgnIXez9KEkEXMcjDFMlBw4ImbX9UMAzEDHCwSm80kSMNuC9OwLchJRpb8TBSsVNUf1bBygQmn1cxzQh0s50Hp4SNk9UG3n1t834fyXwZe6xhKwwVTVfz-0AGTttCku9mtHHLOoSn6xb_qhBUbhC1guFaQTLao6TOvuN1MYpFArOt_ZVpRT8Si7FE.ZKHHIh4DbZDA10vC6bhODQ'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Go directly to login page
  console.log('Going directly to login URL...');
  await page.goto('https://x.com/i/flow/login');
  await page.waitForTimeout(10000);
  await page.screenshot({ path: '/root/.openclaw/workspace/kb_01.png' });
  console.log('On login page');
  
  // Method: Use keyboard only - Tab to input, type, Tab to button, Enter
  console.log('Using keyboard navigation...');
  
  // Press Tab to get to the input field
  await page.keyboard.press('Tab');
  await page.waitForTimeout(500);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(500);
  
  // Now type username
  await page.keyboard.type('shayanmo', { delay: 100 });
  await page.waitForTimeout(2000);
  console.log('Typed username');
  await page.screenshot({ path: '/root/.openclaw/workspace/kb_02.png' });
  
  // Tab to Next button and press Enter
  await page.keyboard.press('Tab');
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(8000);
  
  console.log('Pressed Enter on Next');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/kb_03.png' });
  
  // Check for password field
  const hasPassword = await page.locator('input[name="password"]').count() > 0;
  console.log('Password field exists:', hasPassword);
  
  if (hasPassword) {
    console.log('Password page reached!');
    
    // Type password
    await page.keyboard.type('ShaAgency123!', { delay: 100 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/kb_04.png' });
    
    // Tab to Log in and press Enter
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(10000);
    
    console.log('Final URL:', page.url());
    await page.screenshot({ path: '/root/.openclaw/workspace/kb_05.png' });
    
    if (page.url().includes('home')) {
      console.log('🎉 SUCCESS!');
    }
  } else {
    console.log('Still on username page - form likely reset');
  }
  
  await browser.close();
})();
