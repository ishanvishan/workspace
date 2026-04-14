const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.odjhq1yoFon-MYRft7xqvIQB5l2IfKh5JdCEC0YSy81L-CzOXozgzQ.Zv3QTUILvt_AHs7i.44HMxjAdutfUT9_l-zBfwDzdk9kz12l4bO4tumyL1H56YnJoiQHu8a8gSI-c2YiqRGlESoxjELTiG80NiB1Xzp3mDKD0cpblJEsKG-P2ss9JV2cg3X3wN0DaFtQ2MYXwRawDAFiSjCuWxVkgHbbsUBb3KK2fAJIACz1vPI62ytT0mCMQIVXMkNqt1blOZ9020_wkUDKVoo_MZbW2RhuR7Md09NnkVs-UaLYyYWwM_6E3jn1fzLG4D996v8-4F3k7MkP3k-lFHhDrEEO3xRUPs8fBhpEhhA1u6QOiEsm5tkXviMt6sCXLoGw9sAe60r3vuOBdQayTYSfp0Q9qmTpLaQ1D-KiQdApMQwkMQJxqi9tqBX-YoMeTJfXdyY5GXr4aJPBQtcHah-ZoyWTYOZEfTQoR__Os-8ZsSnGzaMm1hrEEZM4wPWntX7Q-9Dvm-CKS.ePmtspHgrxn73YJWV23OFQ'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Set auth cookies
  await context.addCookies([
    {
      name: 'auth_token',
      value: 'fff3a64d4e264e5cde5ac0864cb4bb42de42e152',
      domain: '.x.com',
      path: '/',
      httpOnly: true,
      secure: true
    },
    {
      name: 'ct0',
      value: 'b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77',
      domain: '.x.com',
      path: '/',
      secure: true
    }
  ]);
  
  console.log('Going to @denohawari profile...');
  await page.goto('https://x.com/denohawari');
  await page.waitForTimeout(5000);
  
  // Screenshot before unblocking
  await page.screenshot({ path: '/root/.openclaw/workspace/before_unblock.png' });
  console.log('Before unblock screenshot saved');
  
  // Find and click the Blocked button to unblock
  console.log('Looking for Blocked button...');
  try {
    // Look for button with "Blocked" text
    const blockedButton = page.locator('button:has-text("Blocked")').first();
    await blockedButton.waitFor({ timeout: 10000 });
    
    console.log('Found Blocked button, clicking to unblock...');
    await blockedButton.click();
    await page.waitForTimeout(3000);
    
    // Confirm the unblock action (usually a confirmation dialog appears)
    // Look for "Unblock" button in dialog
    const unblockConfirm = page.locator('button:has-text("Unblock")').first();
    if (await unblockConfirm.isVisible().catch(() => false)) {
      await unblockConfirm.click();
      console.log('Clicked Unblock confirmation');
      await page.waitForTimeout(3000);
    }
    
    console.log('✓ @denohawari unblocked successfully!');
    
  } catch (err) {
    console.log('Could not find Blocked button or already unblocked:', err.message);
  }
  
  // Screenshot after
  await page.screenshot({ path: '/root/.openclaw/workspace/after_unblock.png' });
  console.log('After unblock screenshot saved');
  
  // Refresh to see full profile
  await page.reload();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/root/.openclaw/workspace/deno_full_profile.png', fullPage: true });
  
  await browser.close();
  console.log('Done!');
})();
