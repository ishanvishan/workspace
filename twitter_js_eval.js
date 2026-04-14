const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.4Q8M0nKHbQVACRqg7GwPxuahsXAjwHBuv45j7jBHdVS6fMfSi4VW7w.6b59j7xzv94LPfd.F081KQ0Qh6ysGqqJZ_iWiPbcNhab2UILJc07z5uiAenXlnCM9SMquxPtfotzgHHrQPeN18aOfxYXQOXRe-9QM8JqGidYzRD2p21cveSdZg9QmpwwUJ3Gf9rChRILkAuIpzYOK8Loo-LbJmisYC4Xl9n09OAZRhezT6YsB97JlGdNcMlTHpBAaCtIyQfAHBV7Dd-Ph42HQPsAXPRDMN4-sZTjRE86PfSQhSHUClr1VDqOEUKkfcQK8RQpiNDmqLnDiRaF6j2jfh_CdljePC9HeV1Z_gO8eX48LxcpR_e4wmHmTqFkj6vYORqL6_DlqWAVOSTITuJukflOjR0zklFUPbr-FOC0tJj2zu9Vs9v60G1xMNl2Qtzpc0JvwCQH97tjxEnU75GcKf6djEbPuISYE9A0URmCUKCsdQHZgR3Zu7TWKTFUocKZfrxIkuXaizVP.AJckIyc5yJsuYRXeGpHw8A'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Go directly to login
  await page.goto('https://x.com/i/flow/login');
  await page.waitForTimeout(8000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/d1.png' });
  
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
  await page.screenshot({ path: '/root/.openclaw/workspace/d2.png' });
  
  // Click Next via JS
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const nextBtn = buttons.find(b => b.textContent.includes('Next'));
    if (nextBtn) nextBtn.click();
  });
  await page.waitForTimeout(6000);
  console.log('Clicked Next');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/d3.png' });
  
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
    await page.screenshot({ path: '/root/.openclaw/workspace/d4.png' });
    
    // Click Log in
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const loginBtn = buttons.find(b => b.textContent.includes('Log in'));
      if (loginBtn) loginBtn.click();
    });
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/d5.png' });
    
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
