const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.GpbqMywalGaqBKZa6ifxMfvFmOYmfC7ojPmRrH7BN5LCgIY3A3pTyA.l-hQjo7tbafn0cNw.KnRuAxwY6GtGEzzXOf_PEs3X8Z7PfYStoxBArH1I65QwHXaVZmPwOcxiSYh6MVIlRyhxFljdFB_uMdi6MbqlPOLw86V7_P-3T4j_JuIhL-I0G2ikbgERztdVZu8-JQ1Nnd3AZ4ThkABpLOlyLmUxMJ3IxfeazcEA0q0ikyyeKFr7tBrxNK5kqQpXBzY_tzW86cnRV7C5G1RfOEFFpXK-ytCdO87wC2DgdYO2Wdv6nK0OUGgRQGtzJqJ9EMvOz01866RT6RJKHQrAOzfKyd-ZuNYD0xhy9fJoVJ2axeTxzELX5eFuk6L5mbDj-Wkna6HBZ4NpGi8WYTRlaF80yZi2h5kuhPvnn0KduwpZpt4T7YqkJMZBVDIv99Zu83WQftmLOBHl_fLdnmZXPcouV_Kv_8i-rc5YiYjqCe0Nq6ncFdMdQ75JErJiYXJCmiS3tOuH.fY7i6kmo8pH_Rsn2tjmKfg'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  await page.goto('https://x.com/login');
  await page.waitForTimeout(8000);
  console.log('Loaded');
  await page.screenshot({ path: '/root/.openclaw/workspace/a1.png' });
  
  // Fill the input
  await page.locator('input[name="text"]').fill('shayanmo');
  await page.waitForTimeout(2000);
  console.log('Filled username');
  await page.screenshot({ path: '/root/.openclaw/workspace/a2.png' });
  
  // Click the Next button - use the button role
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000);
  console.log('Clicked Next');
  await page.screenshot({ path: '/root/.openclaw/workspace/a3.png' });
  
  // Check URL
  const url = page.url();
  console.log('URL after Next:', url);
  
  if (url.includes('flow/login') && !url.includes('enter_password')) {
    // Maybe need to click differently
    console.log('Trying alternative click...');
    await page.click('button[role="button"]:has-text("Next")');
    await page.waitForTimeout(5000);
    await page.screenshot({ path: '/root/.openclaw/workspace/a4.png' });
  }
  
  // Now look for password
  try {
    const passInput = await page.locator('input[name="password"]');
    await passInput.waitFor({ state: 'visible', timeout: 10000 });
    await passInput.fill('ShaAgency123!');
    await page.waitForTimeout(2000);
    console.log('Filled password');
    await page.screenshot({ path: '/root/.openclaw/workspace/a5.png' });
    
    // Click Log in
    await page.click('button[type="submit"]');
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/a6.png' });
    
    console.log('Final URL:', page.url());
    
    if (page.url().includes('home')) {
      console.log('SUCCESS!');
      // Get reference account
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc.png', fullPage: true });
    }
  } catch (e) {
    console.log('Password step failed:', e.message);
    await page.screenshot({ path: '/root/.openclaw/workspace/error.png' });
  }
  
  await browser.close();
})();
