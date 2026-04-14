const { chromium } = require('playwright-core');

(async () => {
  console.log('Connecting to Browserbase...');
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.x4CNKXCUmYMb_17ldGdPfLlnMduOO7-0uDURyKYKkn8B4_zsuw8Ahw.A5Y1yt-mf9pD2Y8m.wUsEkFxuHfA5CBQPZ5yGvRsn6B-JxokJ4U5DDJDTku669rTuFW5_F80MSsKSyom-CZbtO4lX031ZH8xs8PxfBCZo5IU-hbzTwXSVbuwtOrf-DkTINT4i_MCedhBAmfIPchewBuFWCqivOGICLdvdjQqAjIWyDnM_VxmqG5BW0o7xhK-PeOeB2N_DePKQazYcYlV_zK2qSNUZPpYLWVWNESRkdK9FH8-oX2N-f5BW5TKzn8TxMuT9DeGBFj8IHLV3l6onAMqgQo6KKA5Y02hk3B9FsqDOVYYTjFsilk_zgFeTQxnUktqZ9YTNideWuDFi4S3eJ3iKoMn6RaLfxVRZwraMlylSbY-QqKTNL_7sHGN_K65i6XN5jaji39CWORivcCn5sHY5uTGCAx9KYUBXn9VrWC0vIRBk8dlqxS8nObiXVumQ-sKxXGdB0aVlmgdD.vbBB1sXkJDnvfqUFnGP7Ag'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Go to x.com and click Sign in
  console.log('Navigating to x.com...');
  await page.goto('https://x.com');
  await page.waitForTimeout(8000);
  
  await page.click('a[href="/login"]');
  await page.waitForTimeout(6000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/final_01.png' });
  
  // Enter corrected username: Shayannmo
  console.log('Entering username: Shayannmo');
  const usernameInput = page.locator('input[name="text"]').first();
  await usernameInput.waitFor({ state: 'visible' });
  await usernameInput.click();
  await page.waitForTimeout(500);
  await usernameInput.pressSequentially('Shayannmo', { delay: 100 });
  await page.waitForTimeout(2000);
  console.log('✓ Username entered');
  await page.screenshot({ path: '/root/.openclaw/workspace/final_02.png' });
  
  // Click Next
  console.log('Clicking Next...');
  const nextBtn = page.locator('button').filter({ has: page.locator('span:has-text("Next")') }).first();
  await nextBtn.click();
  await page.waitForTimeout(8000);
  console.log('URL after Next:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/final_03.png' });
  
  // Check for password field
  const passwordInput = page.locator('input[name="password"]').first();
  const hasPassword = await passwordInput.isVisible().catch(() => false);
  console.log('Password field visible:', hasPassword);
  
  if (hasPassword) {
    console.log('Entering password...');
    await passwordInput.click();
    await page.waitForTimeout(500);
    await passwordInput.pressSequentially('Shayanagency123', { delay: 100 });
    await page.waitForTimeout(2000);
    console.log('✓ Password entered');
    await page.screenshot({ path: '/root/.openclaw/workspace/final_04.png' });
    
    // Click Log in
    const loginBtn = page.locator('button').filter({ has: page.locator('span:has-text("Log in")') }).first();
    await loginBtn.click();
    await page.waitForTimeout(10000);
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    await page.screenshot({ path: '/root/.openclaw/workspace/final_05.png' });
    
    if (finalUrl.includes('home')) {
      console.log('🎉 SUCCESS! Logged in!');
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/final_dtc.png', fullPage: true });
      console.log('✓ DtcMamun profile captured');
    } else {
      console.log('Not on home page. Possible 2FA or verification needed.');
    }
  } else {
    console.log('Password field not found. Form may have reset.');
  }
  
  await browser.close();
})();
