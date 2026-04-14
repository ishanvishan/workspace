const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.LmG78pupHfcaPQdFlsPNOlWbyGzYM2K2HHp18XlGsrE0aG9-T2HnnA.ncqMjAAId2a4oFFL.L5YTREMBP8JPx8f5oOrB0pEOt-w9lTWnQObAm-EF4at1OTBXtZ_SUQThnCs5DjGN7voMd9RIThCDn8IPkN9tvjGolfKTj13P_o-EPE6br7657HTY8ujHT2zTwHUpnNHhrvjCa8Vz_bd-Lg7udZFx6AmvZWH2wjFApeVv8g1mCtq0hqTSnfy7zvqcPasDKjXTVP0eDaYi8NU2zE-eOORBMHIimh03d-4QVYuKcgCS4kN7ru2grucanq2tIIX3tZRd2LYuuGuB0R7599T7w8NP2PL_ct22q8279mMpE9_HW_9KVpEwQBWpL_HU6xLXeUMy4nyJ2uJOEjoDCGVMTBvDff7x2L--18Yfte6bV2l9UIXm1kWjeZ0h_l_k1cYxPSfSKup3ysXAqaeZQyqBhanyavJPzT1wb_HbRfvbIZRbKnhvcM7_0np1iGzvHS52ZRLK.iYtC22DhnJm5NdWv_F8j0A'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to login
  await page.goto('https://x.com/login');
  await page.waitForTimeout(10000);
  
  console.log('Page loaded');
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_step1.png' });
  
  try {
    // Wait for and fill the username field
    console.log('Looking for username field...');
    await page.waitForSelector('input[autocomplete="username"]', { timeout: 10000 });
    const usernameField = await page.locator('input[autocomplete="username"]');
    
    console.log('Filling username...');
    await usernameField.fill('shayanmo');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_step2.png' });
    
    // Click the Next button (span with text "Next")
    console.log('Clicking Next...');
    await page.click('span:has-text("Next")');
    await page.waitForTimeout(4000);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_step3.png' });
    
    // Wait for password field
    console.log('Looking for password field...');
    await page.waitForSelector('input[name="password"]', { timeout: 10000 });
    const passwordField = await page.locator('input[name="password"]');
    
    console.log('Filling password...');
    await passwordField.fill('ShaAgency123!');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_step4.png' });
    
    // Click Log in
    console.log('Clicking Log in...');
    await page.click('span:has-text("Log in")');
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_step5.png' });
    
    // Check final state
    const url = page.url();
    const title = await page.title();
    console.log('Final URL:', url);
    console.log('Final title:', title);
    
    if (url.includes('home') || url === 'https://x.com/home') {
      console.log('SUCCESS: Logged in!');
      // Navigate to profiles to analyze
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtcmamun.png' });
      console.log('Screenshot saved of DtcMamun profile');
    } else {
      console.log('Login may have issues. Check screenshot.');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({ path: '/root/.openclaw/workspace/twitter_error.png' });
  }
  
  await browser.close();
})();
