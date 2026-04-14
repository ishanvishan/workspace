const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.YSuQJ8veWk08yUrds_n_aPnkseR5-dXsYzqtK-xDQIj6IuMhayjTqA.crcV9_y324iEG3LX.fplGwbK2dTC78VIOfzrOAVXrJ7UToaF8stF4StxQKDXkGTiffk1tGzFqI33FBsqpUYfmImXvo3-Xlp1OkQZL4Uq2b_u-RrNbEKDyxh_WFYfkDEpmcI-IBq-YD2wotOUgUDIYZXFk0RiKDJOdJtJS29CHI5g_pIQsCALeCf84lFGKTlPuYxOJkM0IivT8kW50jLw_v365BrDi1BjXALqMizZE2XOiP5S2XHaUD9EO9LGovZ0C3BxHW0JfdpL8NVCQvNtxQayjmLwU3eqsf_JUZquxxL44GGGD5_A0VXdnV9YemxBdL_msR_0NQMIOIbeIJ-37dVhva_xARMfMZ-qibTFlXqn7XoQZpdIBnD3dMz_Bb_vYR37oNit5Y2Yion5lqVbkXIfHAJ8UnwO_gYHL-R6XaJbU_Yphlkgczq1DD4-JcFgsX9sFyFBYIhgg4PJ_.FuzVvSxilRhO9Rj-L1Q_Pw'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  await page.goto('https://x.com/login');
  await page.waitForTimeout(8000);
  console.log('Loaded');
  await page.screenshot({ path: '/root/.openclaw/workspace/b1.png' });
  
  // Fill username
  await page.locator('input[name="text"]').fill('shayanmo');
  await page.waitForTimeout(2000);
  console.log('Filled username');
  await page.screenshot({ path: '/root/.openclaw/workspace/b2.png' });
  
  // Click using JavaScript
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button, div[role="button"], span'));
    const nextBtn = buttons.find(b => b.textContent.trim() === 'Next');
    if (nextBtn) nextBtn.click();
  });
  
  await page.waitForTimeout(5000);
  console.log('Clicked Next');
  await page.screenshot({ path: '/root/.openclaw/workspace/b3.png' });
  
  console.log('URL:', page.url());
  
  // Try password
  try {
    const passField = page.locator('input[type="password"]').first();
    await passField.waitFor({ timeout: 10000 });
    await passField.fill('ShaAgency123!');
    await page.waitForTimeout(2000);
    console.log('Filled password');
    await page.screenshot({ path: '/root/.openclaw/workspace/b4.png' });
    
    // Click Log in via JS
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, div[role="button"], span'));
      const loginBtn = buttons.find(b => b.textContent.trim() === 'Log in');
      if (loginBtn) loginBtn.click();
    });
    
    await page.waitForTimeout(8000);
    await page.screenshot({ path: '/root/.openclaw/workspace/b5.png' });
    
    const finalUrl = page.url();
    console.log('Final URL:', finalUrl);
    
    if (finalUrl.includes('home')) {
      console.log('SUCCESS!');
      await page.goto('https://x.com/DtcMamun');
      await page.waitForTimeout(5000);
      await page.screenshot({ path: '/root/.openclaw/workspace/dtc_final.png', fullPage: true });
    } else {
      console.log('Not on home page, checking...');
      const html = await page.content();
      console.log('HTML snippet:', html.substring(0, 500));
    }
  } catch (e) {
    console.log('Error:', e.message);
    await page.screenshot({ path: '/root/.openclaw/workspace/b_error.png' });
  }
  
  await browser.close();
})();
