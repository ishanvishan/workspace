const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.bxCtOXHpjNX3JHbvXy_SNROxt6Rh9_VySuSrE8T7_tVDzzsu21o-ug.eR-KFZB1ZhFgJ8uF.fmgxFrbF7emuGDCRL27GHgXhj1ZoUHlowciOc_bGmWAgnnFbXYu3UQ4KfIf76fFhnCTVv6VtSgnvVHYgw2Y8ESzI-JrPTXbAIcwbALYGpaz6fA0lSdBNy82ocaNsMPmHMEsMm_HRpijBuRmryI5Phh2iWPExelbn2gzgLBaGt7OobDcWT4zZL3jwHY5YvMQhGkvo9pxac6hG6LI0q9fvHUevpDflxt7XppP9cK1o5fMQjkkih3yibMsD0cPY2_UE4pA0xjKadeEkDEvSLIYYFhzazq5E5aKA0X_szhqLojnkKhYhRIJh5_NCvoqNn9fUousf0Otj2qlJjHd3KRRPIqjep0QNWKD9sVtT-nSAGEvnTlVXnXZTwQjha_YwUYDpqc6Ao45mvqQbSfwmMNSOdkT9EMbTHYCOAWH5TJtMFTx3o3xeBKsRnIfUF4kGZh9_.8LIpV9UHfqRbNyHIFdNN-w'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  await page.goto('https://x.com/i/flow/login');
  await page.waitForTimeout(10000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/f1.png' });
  
  // Try typing with focus first
  const input = page.locator('input').first();
  await input.focus();
  await page.waitForTimeout(1000);
  await input.type('shayanmo', { delay: 50 });
  await page.waitForTimeout(3000);
  console.log('Typed username');
  await page.screenshot({ path: '/root/.openclaw/workspace/f2.png' });
  
  // Check if text was entered
  const value = await input.inputValue();
  console.log('Input value:', value);
  
  // Try clicking Next button - look for the specific span
  const nextSpans = await page.locator('span').all();
  for (const span of nextSpans) {
    const text = await span.textContent();
    if (text === 'Next') {
      console.log('Found Next span, clicking...');
      await span.click();
      break;
    }
  }
  
  await page.waitForTimeout(8000);
  console.log('After Next click');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/f3.png' });
  
  // Check for password field
  const passwordInputs = await page.locator('input[type="password"]').count();
  console.log('Password inputs found:', passwordInputs);
  
  if (passwordInputs > 0) {
    const passInput = page.locator('input[type="password"]').first();
    await passInput.type('ShaAgency123!', { delay: 50 });
    await page.waitForTimeout(2000);
    console.log('Typed password');
    await page.screenshot({ path: '/root/.openclaw/workspace/f4.png' });
    
    // Click Log in
    const loginSpans = await page.locator('span').all();
    for (const span of loginSpans) {
      const text = await span.textContent();
      if (text === 'Log in') {
        console.log('Found Log in span, clicking...');
        await span.click();
        break;
      }
    }
    
    await page.waitForTimeout(10000);
    await page.screenshot({ path: '/root/.openclaw/workspace/f5.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS! Logged in.');
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc_final.png', fullPage: true });
    } else {
      console.log('Not on home page');
    }
  } else {
    console.log('No password field appeared');
  }
  
  await browser.close();
})();
