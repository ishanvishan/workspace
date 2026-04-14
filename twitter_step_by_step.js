const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.wxjBiUbLsK9Gv-PBRNj02Twle9XvBbbRocS55mp6LRpN_dM1vxDh7g.HoultFpkVCtBj8xV.BxTpzpwX5JT7CxKiqYIuooT6IyXcos0Xxo1_TmSwLgsQNBZ1eCgLGyqVDrWjPieyttfBYPbGkf2Qh5Nf645qEFIkypmyANz2gJQtMUFxgJM1AfYHxhnQd-rcCEa6f5TycdinaecYr405s7yF5fXh768pn8WoFGrz1vViNe7cSaX0NZj2BgEBnnnh0cg23M0cksFYWvVUPpGQJ6TpYDR2INGwPwhkVuJwnHprylRT8OWwlkrDwtjpqQrq_O8JWGvV0ND1YJVcld09RurntCQFDwHMZ0zEDZ8JPHN0mFTDGxNDZj2XDc7Q4Tjg4bG6i1TGezx0syEH1u75DE_NQLRDixgXkGsaLZjVOClTkDQGLecSWU74yB2BPA8oKYUJUyw11J5ZwVAuu8NyA_CElGLpAxLzuWukhzCqtVaGUKCIHut0ISywqMKiW-W9Lm1UOoBG.SXB-GsFr3iSpeC7iTyQRlQ'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Step 1: Go to x.com
  console.log('Step 1: Going to x.com...');
  await page.goto('https://x.com');
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step1_home.png' });
  console.log('On x.com homepage');
  
  // Step 2: Click "Sign in" at the bottom
  console.log('Step 2: Clicking Sign in...');
  // Look for Sign in link/button
  const signInBtn = await page.locator('a[href="/login"], a:has-text("Sign in"), span:has-text("Sign in")').first();
  await signInBtn.click();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step2_loginpage.png' });
  console.log('On login page');
  
  // Step 3: Type username
  console.log('Step 3: Typing username...');
  const usernameInput = await page.locator('input[name="text"]').first();
  await usernameInput.fill('shayanmo');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step3_username.png' });
  console.log('Username entered');
  
  // Step 4: Click Next
  console.log('Step 4: Clicking Next...');
  const nextBtn = await page.locator('span:has-text("Next")').first();
  await nextBtn.click();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step4_afternext.png' });
  console.log('Clicked Next');
  console.log('Current URL:', page.url());
  
  // Step 5: Type password
  console.log('Step 5: Typing password...');
  const passwordInput = await page.locator('input[name="password"]').first();
  await passwordInput.waitFor({ timeout: 15000 });
  await passwordInput.fill('ShaAgency123!');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step5_password.png' });
  console.log('Password entered');
  
  // Step 6: Click Log in
  console.log('Step 6: Clicking Log in...');
  const loginBtn = await page.locator('span:has-text("Log in")').first();
  await loginBtn.click();
  await page.waitForTimeout(8000);
  await page.screenshot({ path: '/root/.openclaw/workspace/step6_afterlogin.png' });
  
  const finalUrl = page.url();
  console.log('Final URL:', finalUrl);
  console.log('Final title:', await page.title());
  
  if (finalUrl.includes('home')) {
    console.log('SUCCESS! Logged in.');
    // Go to reference accounts
    await page.goto('https://x.com/DtcMamun');
    await page.waitForTimeout(5000);
    await page.screenshot({ path: '/root/.openclaw/workspace/dtc_profile.png', fullPage: true });
    console.log('DtcMamun profile captured');
  } else {
    console.log('Not on home page. Check screenshot.');
  }
  
  await browser.close();
})();
