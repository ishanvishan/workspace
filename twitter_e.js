const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.AUY5SG-QGTHitKTSfiPvpMLDnIfRPxvA-qE0Y8ZEhee9yrwpjpm1aw.ik_yDsEFa7pWC9nD.G8bi-NU5Xyruk5BXYvqls8wP-wrnAjBmAAD2yon5fmRPDz5HZbFSxaRfwsL8uThuOCtLz6Y8wIbYcM7yb24oXvQ6HHzO5-ZCNSrjznn4BxxEe51EXW_qmjc-irmJj9DwBmKGecmsmJcd8jpTSyvUZvBM8dRu33eo-2ND3FQeGYRPGfzIpD7A1GyRg7NS-F81_WEZXTYHqcnG3Q3WwfvUvcCZ6ujs8BAdCMKcWipraNp4mSczMFjK4Bp-W51cTrnwnbuYmhQtUbvVvNo78b05-o4qpFu8tticpkJeFkB73wTYxmNFMXNYLFJlsYvSF2JwklsW0i_XOq2K6CfcsFQbhri7WDRSWWMepZVjhIFGCK6BROX7SJOPnspb_8P-7KMk4PxDQnlsCjTagEjGCTwqrg1QOK4NHA29O4mdP1WPNN_rHB9_7jCEdsQ5TzNGlp40.fc9vfq9X2wJ4QFqLmg7JYA'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Go directly to login
  await page.goto('https://x.com/i/flow/login');
  await page.waitForTimeout(8000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/e1.png' });
  
  // Use JavaScript to fill and submit
  await page.evaluate(() => {
    const input = document.querySelector('input[name="text"]');
    if (input) {
      input.value = 'shayanmo';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  await page.waitForTimeout(2000);
  console.log('Filled username via JS');
  await page.screenshot({ path: '/root/.openclaw/workspace/e2.png' });
  
  // Click Next via JS
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const nextBtn = buttons.find(b => b.textContent.includes('Next'));
    if (nextBtn) nextBtn.click();
  });
  await page.waitForTimeout(6000);
  console.log('Clicked Next');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/e3.png' });
  
  // Check for password field
  const hasPassword = await page.evaluate(() => {
    return !!document.querySelector('input[name="password"]');
  });
  console.log('Has password field:', hasPassword);
  
  if (hasPassword) {
    await page.evaluate(() => {
      const input = document.querySelector('input[name="password"]');
      if (input) {
        input.value = 'ShaAgency123!';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await page.waitForTimeout(2000);
    console.log('Filled password');
    await page.screenshot({ path: '/root/.openclaw/workspace/e4.png' });
    
    // Click Log in
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const loginBtn = buttons.find(b => b.textContent.includes('Log in'));
      if (loginBtn) loginBtn.click();
    });
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/e5.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS!');
    }
  } else {
    // Check what page we're on
    const html = await page.content();
    console.log('Page HTML:', html.substring(0, 1000));
  }
  
  await browser.close();
})();
