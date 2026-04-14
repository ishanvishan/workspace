const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.hQyplUV2r7eBeFnYUooOtkP_wY8h5judnt4L0dPlDlUWVesd-yhDng.Sv0RRvdxcudHUgOU.ljhsj5svDeggSK8ZxAg_NQZb0UVVYMr6ro1VuEb1hQ4n09umdcc7AHZ607uaVezgB5JKZil1VLDaEtFXB0Pr3gQOp6DqDiX-xJe1YP4mJaWUzJ_H6MIfZ_V-S11tiiXFMAUewg4R7RHEFqQ2hlJ6SgO99Daakzi7DP6hfsReUy8b0Mi48C9kyITnfVpkxHEHZ2NYjdV67VPuOWi4k0qWB-DGUSDEadMpysJEjXLEIuduwAWh2Wmaugp1F3sSrlqn8JwliBi6KoW8XoIfnhSfe36Qw2LakVf2Id4skdYSsWz_XDepxwYzhD6oNymcjQ6WbFZK9x0CKRnUmMlxAR-eu27ltILv6q_N7u39-pOBaxoxs5pIXnlJ8iCZYtHo9hwCqrvlMCbobh7oat57WA2x2AUZLM7KWTLZ9haBeUZPLELijnSNiZtgul9Gq8cQDg64.TeVISTsMqDnY5nHfZNgQ7w'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to login
  await page.goto('https://x.com/login');
  await page.waitForTimeout(8000);
  
  console.log('Page loaded');
  await page.screenshot({ path: '/root/.openclaw/workspace/tw_1.png' });
  
  try {
    // Look for the input and interact with it properly
    console.log('Finding input field...');
    const input = await page.locator('input').first();
    await input.click();
    await page.waitForTimeout(1000);
    await input.fill('shayanmo');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/tw_2.png' });
    
    // Press Enter instead of clicking
    console.log('Pressing Enter...');
    await input.press('Enter');
    await page.waitForTimeout(5000);
    await page.screenshot({ path: '/root/.openclaw/workspace/tw_3.png' });
    
    // Check if we're on password page
    const url = page.url();
    console.log('URL after Enter:', url);
    
    // Try to find password field with multiple selectors
    const passwordSelectors = [
      'input[name="password"]',
      'input[type="password"]',
      'input[autocomplete="current-password"]'
    ];
    
    let passwordInput = null;
    for (const selector of passwordSelectors) {
      try {
        passwordInput = await page.locator(selector).first();
        const isVisible = await passwordInput.isVisible({ timeout: 3000 });
        if (isVisible) {
          console.log('Found password with selector:', selector);
          break;
        }
      } catch (e) {
        continue;
      }
    }
    
    if (passwordInput) {
      await passwordInput.fill('ShaAgency123!');
      await page.waitForTimeout(2000);
      await page.screenshot({ path: '/root/.openclaw/workspace/tw_4.png' });
      
      await passwordInput.press('Enter');
      await page.waitForTimeout(8000);
      await page.screenshot({ path: '/root/.openclaw/workspace/tw_5.png' });
      
      // Check final state
      const finalUrl = page.url();
      const title = await page.title();
      console.log('Final URL:', finalUrl);
      console.log('Final title:', title);
      
      if (finalUrl.includes('home')) {
        console.log('SUCCESS!');
        // Go to reference accounts
        await page.goto('https://x.com/DtcMamun');
        await page.waitForTimeout(5000);
        await page.screenshot({ path: '/root/.openclaw/workspace/dtc_1.png', fullPage: true });
        console.log('DtcMamun screenshot saved');
      }
    } else {
      console.log('No password field found. Current page:');
      const html = await page.content();
      console.log(html.substring(0, 1000));
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({ path: '/root/.openclaw/workspace/tw_error.png' });
  }
  
  await browser.close();
})();
