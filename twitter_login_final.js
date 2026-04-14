const { chromium } = require('playwright-core');

(async () => {
  console.log('Connecting to Browserbase...');
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.blp3SlpAzg_2W6dcNKzZe1mhLcgfLLRYYafuekuPixqyj52hKhEptw.q4o42g8R1r7Wjz5Q.-Dg4wqf0y0-xL037kXOu-f79_Xeb5zGjNmELp6din98A7go0vJKIRbD1APPqfVE0AFtx6x94HR9-PIIB7PgHxVXjZ8gIZ4QsWmAF1R4te6QiorOcbBkdngmfkbMM_uvkMPJkRdy7aPZVsrRRWD_erJQ2T6ofPuoyyRHFY1kyni17bNhC2mj2xd7faYF-AE2n10mucXrF1L_bjbx1oIzmlhcqoGKb82VRvNgHZgnz320BoU49ZGNsEgGrdvqb2A_BWoVnjONnmHie4ehXRp-J3TjQcp27iIuK-TtXehSx3-ViOT_vq7Hkgs3wJR2WnxnZUvH2fIszwWCj2Rzwuj4tV_XNmJmgXJc5hUI6LC2ENS3I3TtEUInTd5PVYjCoggXEbCNZrvNQUDjkDQcuPNiOX40rFQR4eo4Bjgm47LyFvO5yTOpw-GAd1gjzrxh8VtYL.m8m9HykqU86VtvlKIUZY5g'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Step 1: Go to x.com
  console.log('Step 1: Navigating to x.com...');
  await page.goto('https://x.com');
  await page.waitForTimeout(8000);
  await page.screenshot({ path: '/root/.openclaw/workspace/tw_01_home.png' });
  console.log('✓ On x.com homepage');
  
  // Step 2: Click "Sign in" button
  console.log('Step 2: Looking for Sign in button...');
  const signInLinks = await page.locator('a[href="/login"]').all();
  console.log(`Found ${signInLinks.length} login links`);
  
  if (signInLinks.length > 0) {
    await signInLinks[0].click();
    console.log('✓ Clicked Sign in');
  }
  
  await page.waitForTimeout(6000);
  await page.screenshot({ path: '/root/.openclaw/workspace/tw_02_loginpage.png' });
  console.log('✓ On login page');
  
  // Step 3: Enter username with careful interaction
  console.log('Step 3: Entering username...');
  const usernameInput = page.locator('input[name="text"]').first();
  
  // Wait for input to be ready
  await usernameInput.waitFor({ state: 'visible', timeout: 15000 });
  
  // Click to focus
  await usernameInput.click();
  await page.waitForTimeout(1000);
  
  // Type with delay
  await usernameInput.pressSequentially('shayanmo', { delay: 150 });
  await page.waitForTimeout(3000);
  
  // Verify value was entered
  const enteredValue = await usernameInput.inputValue();
  console.log(`✓ Username entered: ${enteredValue}`);
  await page.screenshot({ path: '/root/.openclaw/workspace/tw_03_username.png' });
  
  // Step 4: Click Next button
  console.log('Step 4: Clicking Next...');
  
  // Find the Next button by looking for span with text "Next" inside a button
  const nextButton = await page.locator('button').filter({ has: page.locator('span:has-text("Next")') }).first();
  
  // Check if enabled
  const isEnabled = await nextButton.isEnabled();
  console.log(`Next button enabled: ${isEnabled}`);
  
  if (isEnabled) {
    await nextButton.click();
    console.log('✓ Clicked Next');
  }
  
  await page.waitForTimeout(8000);
  const urlAfterNext = page.url();
  console.log(`URL after Next: ${urlAfterNext}`);
  await page.screenshot({ path: '/root/.openclaw/workspace/tw_04_afternext.png' });
  
  // Step 5: Check if password field appeared
  console.log('Step 5: Looking for password field...');
  const passwordInput = page.locator('input[name="password"]').first();
  
  try {
    await passwordInput.waitFor({ state: 'visible', timeout: 15000 });
    console.log('✓ Password field found');
    
    // Click to focus
    await passwordInput.click();
    await page.waitForTimeout(1000);
    
    // Type password with delay
    await passwordInput.pressSequentially('ShaAgency123!', { delay: 150 });
    await page.waitForTimeout(3000);
    console.log('✓ Password entered');
    await page.screenshot({ path: '/root/.openclaw/workspace/tw_05_password.png' });
    
    // Step 6: Click Log in
    console.log('Step 6: Clicking Log in...');
    const loginButton = await page.locator('button').filter({ has: page.locator('span:has-text("Log in")') }).first();
    
    const loginEnabled = await loginButton.isEnabled();
    console.log(`Log in button enabled: ${loginEnabled}`);
    
    if (loginEnabled) {
      await loginButton.click();
      console.log('✓ Clicked Log in');
    }
    
    await page.waitForTimeout(10000);
    const finalUrl = page.url();
    console.log(`Final URL: ${finalUrl}`);
    await page.screenshot({ path: '/root/.openclaw/workspace/tw_06_final.png' });
    
    // Check if logged in
    if (finalUrl.includes('home') || finalUrl === 'https://x.com/home') {
      console.log('🎉 SUCCESS! Logged into Twitter!');
      
      // Navigate to reference account
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/tw_07_dtcmamun.png', fullPage: true });
      console.log('✓ Captured DtcMamun profile');
    } else {
      console.log('⚠️ Not on home page. Login may have failed or requires verification.');
    }
    
  } catch (err) {
    console.log(`✗ Password field not found: ${err.message}`);
    console.log('The form may have reset. Check screenshot tw_04_afternext.png');
  }
  
  await browser.close();
  console.log('Done.');
})();
