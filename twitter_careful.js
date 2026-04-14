const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.rN7WVmU0qRzgvkFS-rC3k3qTCUkSbJDgYEp6JAmi9AXC01W2xCbHlA.ha1ldtAolybNYo92.6cJ7ParC2wMbA9wjN-TWM2ks3SSIiRWz6MVdCxeVbjCOrmwJkFgVWkCHUE_EFaUFD0RBI1_-izTtSE2vKKVcC50yS7DCHRRuG5wbfAnfxcyCXi36kNVEVOwpoKHF2aj1WiKV6QuMPNXvpC5iwFAR7e01O04TBENspSKtobIxV2OA2LtlEEeKVtQ1DuOhM30x2puOJ5DXeDvxPUgBuMRqhi1ewXgtFYnt4gslMbj4IbYmSPAkzUQoSAjKMXlFVyp_mT_aBfOWZEN14F_31m5NiYshUExBQOwpqf4Zhno1Tfz-tGh6vXFxAO_rN38iHLMWVsPL2PMOxxSZ2S4gRrwNHF_JCOcN6FpvCQClpaBfMbVyw4GX_AHUpDYGNyvua-BiiaZiJeoxQndZwjiUyAYXDn8dE8eKkPM6y7pdnmG44eoscqGig6rpKlcbbAXTmvDo.4XZYKnKT8c-X5HusbjTkQg'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  await page.goto('https://x.com');
  await page.waitForTimeout(6000);
  console.log('On x.com');
  await page.screenshot({ path: '/root/.openclaw/workspace/c1.png' });
  
  // Click Sign in
  await page.click('a[href="/login"]');
  await page.waitForTimeout(6000);
  console.log('Clicked Sign in');
  await page.screenshot({ path: '/root/.openclaw/workspace/c2.png' });
  
  // Click on the input field first
  const input = page.locator('input[name="text"]');
  await input.click();
  await page.waitForTimeout(1000);
  
  // Type slowly
  await input.type('shayanmo', { delay: 100 });
  await page.waitForTimeout(2000);
  console.log('Typed username');
  await page.screenshot({ path: '/root/.openclaw/workspace/c3.png' });
  
  // Find and click the Next button - try multiple methods
  console.log('Clicking Next...');
  
  // Method 1: Try to find button by text
  const buttons = await page.locator('button').all();
  console.log('Found', buttons.length, 'buttons');
  
  for (const btn of buttons) {
    const text = await btn.textContent();
    if (text && text.includes('Next')) {
      console.log('Found Next button with text:', text);
      await btn.click();
      break;
    }
  }
  
  await page.waitForTimeout(6000);
  console.log('After Next click');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/c4.png' });
  
  // Look for password input
  const passInput = page.locator('input[name="password"]');
  try {
    await passInput.waitFor({ timeout: 10000 });
    console.log('Password field found');
    
    await passInput.click();
    await page.waitForTimeout(1000);
    await passInput.type('ShaAgency123!', { delay: 100 });
    await page.waitForTimeout(2000);
    console.log('Typed password');
    await page.screenshot({ path: '/root/.openclaw/workspace/c5.png' });
    
    // Click Log in
    const loginButtons = await page.locator('button').all();
    for (const btn of loginButtons) {
      const text = await btn.textContent();
      if (text && text.includes('Log in')) {
        console.log('Found Log in button');
        await btn.click();
        break;
      }
    }
    
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/c6.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS!');
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc_mamun.png', fullPage: true });
    }
  } catch (e) {
    console.log('Error:', e.message);
    await page.screenshot({ path: '/root/.openclaw/workspace/c_error.png' });
  }
  
  await browser.close();
})();
