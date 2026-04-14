const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.Jh7yEyZBd_EcdmC4U5Fj9o94blb__Tor65K1VXdgJ6rd4dvxoyYPcQ.iz3Pv2kiNe_OezWL.g4YfJaziG8dpNv0DPGQ90NDpzYILDjoQDoNtmN06Y2ley9ot7Nss5QQQyN-O0piBJHyRGiwf1QFCWIpqYOygiAWUQZjTTNQ4QNURrGrnPB9InxYzKgOvjFUdKWC5hNyrLSWX3xWm1jiXpZtf4iI7Jt_kzyEdMlmhvSl3OSM5g68pvTg8WYpe3zcTA8j9yMlQ3NtrVJMOO8w3rH5Gmwm42f5kUKaXQJOSkhKtewhM9INU2CU7R-ZQjLHIxIulF8MJfdCyuL_65jRhX5xfFjES1hEzsYhYlyNYADKauZ4VzXGaqzmh3S3t-2rQzTUFnoSfbVYRCL2A1DDOvJhSumNUdmfdlEhv4dTCTL84fDE27aaHsy_4e31yLPf-1woFWMAXihqbKTn13RCGffXVDK-AG73L8Mn2tHnDdkckPIzMewCbm629g_rQiYCBuo4RX5ui.uGHJZA1WaEnxpJ8gxtinXg'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to x.com
  await page.goto('https://x.com');
  await page.waitForTimeout(5000);
  console.log('On x.com');
  await page.screenshot({ path: '/root/.openclaw/workspace/login_home.png' });
  
  // Click Sign in
  const signInLink = await page.locator('a[href="/login"]').first();
  await signInLink.click();
  await page.waitForTimeout(5000);
  console.log('On login page');
  await page.screenshot({ path: '/root/.openclaw/workspace/login_form.png' });
  
  // Get the input and enter username
  const usernameInput = await page.locator('input[name="text"]').first();
  await usernameInput.click();
  await page.waitForTimeout(500);
  await usernameInput.fill('shayanmo');
  await page.waitForTimeout(2000);
  console.log('Username entered');
  await page.screenshot({ path: '/root/.openclaw/workspace/login_username.png' });
  
  // Find and click Next button
  const nextButton = await page.locator('button:has(span:has-text("Next"))').first();
  await nextButton.click();
  await page.waitForTimeout(5000);
  console.log('Next clicked');
  console.log('URL after Next:', page.url());
  await page.screenshot({ path: '/root/.openclaw/workspace/login_after_next.png' });
  
  // Check if password field exists
  const passwordInput = await page.locator('input[name="password"]').first();
  const isPasswordVisible = await passwordInput.isVisible().catch(() => false);
  console.log('Password field visible:', isPasswordVisible);
  
  if (isPasswordVisible) {
    await passwordInput.fill('ShaAgency123!');
    await page.waitForTimeout(2000);
    console.log('Password entered');
    await page.screenshot({ path: '/root/.openclaw/workspace/login_password.png' });
    
    // Click Log in
    const loginButton = await page.locator('button:has(span:has-text("Log in"))').first();
    await loginButton.click();
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/login_final.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS: Logged in!');
      // Navigate to DtcMamun
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc_profile.png', fullPage: true });
    } else {
      console.log('Not on home page yet');
    }
  } else {
    console.log('Password field not found');
  }
  
  await browser.close();
})();
