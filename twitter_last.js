const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.Jh7yEyZBd_EcdmC4U5Fj9o94blb__Tor65K1VXdgJ6rd4dvxoyYPcQ.iz3Pv2kiNe_OezWL.g4YfJaziG8dpNv0DPGQ90NDpzYILDjoQDoNtmN06Y2ley9ot7Nss5QQQyN-O0piBJHyRGiwf1QFCWIpqYOygiAWUQZjTTNQ4QNURrGrnPB9InxYzKgOvjFUdKWC5hNyrLSWX3xWm1jiXpZtf4iI7Jt_kzyEdMlmhvSl3OSM5g68pvTg8WYpe3zcTA8j9yMlQ3NtrVJMOO8w3rH5Gmwm42f5kUKaXQJOSkhKtewhM9INU2CU7R-ZQjLHIxIulF8MJfdCyuL_65jRhX5xfFjES1hEzsYhYlyNYADKauZ4VzXGaqzmh3S3t-2rQzTUFnoSfbVYRCL2A1DDOvJhSumNUdmfdlEhv4dTCTL84fDE27aaHsy_4e31yLPf-1woFWMAXihqbKTn13RCGffXVDK-AG73L8Mn2tHnDdkckPIzMewCbm629g_rQiYCBuo4RX5ui.uGHJZA1WaEnxpJ8gxtinXg'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Go directly to login page
  await page.goto('https://x.com/i/flow/login');
  await page.waitForTimeout(8000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/last1.png' });
  
  // Wait for input to be fully ready
  await page.waitForSelector('input[name="text"]', { state: 'visible' });
  const input = page.locator('input[name="text"]');
  
  // Clear and fill
  await input.clear();
  await page.waitForTimeout(500);
  await input.pressSequentially('shayanmo', { delay: 100 });
  await page.waitForTimeout(3000);
  
  // Verify value
  const val = await input.inputValue();
  console.log('Input value after typing:', val);
  await page.screenshot({ path: '/root/.openclaw/workspace/last2.png' });
  
  // Click the Next button by finding it carefully
  const allButtons = await page.locator('button').all();
  for (const btn of allButtons) {
    const span = await btn.locator('span').first();
    const text = await span.textContent().catch(() => '');
    if (text === 'Next') {
      console.log('Found Next button');
      // Make sure it's enabled
      const isEnabled = await btn.isEnabled();
      console.log('Button enabled:', isEnabled);
      if (isEnabled) {
        await btn.click({ delay: 100 });
        break;
      }
    }
  }
  
  await page.waitForTimeout(8000);
  console.log('After click');
  console.log('URL:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/last3.png' });
  
  // Check for password
  const hasPass = await page.locator('input[name="password"]').count() > 0;
  console.log('Has password field:', hasPass);
  
  if (hasPass) {
    const pass = page.locator('input[name="password"]');
    await pass.pressSequentially('ShaAgency123!', { delay: 100 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/last4.png' });
    
    // Click Log in
    const loginBtns = await page.locator('button').all();
    for (const btn of loginBtns) {
      const span = await btn.locator('span').first();
      const text = await span.textContent().catch(() => '');
      if (text === 'Log in') {
        await btn.click({ delay: 100 });
        break;
      }
    }
    
    await page.waitForTimeout(10000);
    await page.screenshot({ path: '/root/.openclaw/workspace/last5.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS!');
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc_final.png', fullPage: true });
    }
  }
  
  await browser.close();
})();
