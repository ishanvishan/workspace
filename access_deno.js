const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.6pFrOYk_YTIxafYTVg98-wsS0EB32sunnUEGZkpY_2NMKhGrrfRHow.Olztj9JQIZKpBXNK.U4fH16DQyJOF408kDQAXjtl-ZMB76MZ32Ve9S-BPqWmaq2kVV7K38w6lIyDYVYMWFVTpTmXz-JG2vLECYWFifG2alO12KBdWptjLyldoQFS_y6wYE8eWHGFiZqfrTPVHTZpaUKc693RxVvNBV66SPDXV0izVVU43OZ2VjUaquuDS_FNAcddTJam5X8GIVtf1vU5LvxGwJpxRn9LBncKJhyOSkzTb3gwVqDzQl1U5ht6mfM_Z-5-4U5H-c88lCFLZlUrdwDkFV3GEUHKgF4gnP04VJe7Z2P1alyrEnTzm3-wldGJqjqReCWC5VbmarqkozNH9ybiiUaj0p5s6Uml1kaxoO385AdKmhT8cNRvLgdO28tceGNBvK6pqRx8AH1x1diIwvrz_53jMsIWdJuqUrt48zDONlHQ8r5ig8OrWkRdaJNLke4XVRGWS-sS4Bk11.m7O05WHy-ihbIsmglec5Cw'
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
  
  console.log('Accessing @denohawari via View posts...');
  await page.goto('https://x.com/denohawari');
  await page.waitForTimeout(5000);
  
  // Screenshot of blocked page
  await page.screenshot({ path: '/root/.openclaw/workspace/deno_blocked.png' });
  console.log('Blocked page screenshot saved');
  
  // Try to find and click "View posts" button
  try {
    // Look for the View posts button/link
    const viewPostsButton = page.locator('text=View posts').first();
    await viewPostsButton.waitFor({ timeout: 5000 });
    await viewPostsButton.click();
    console.log('Clicked View posts');
    await page.waitForTimeout(5000);
  } catch (err) {
    console.log('View posts button not found, trying alternative approach...');
    // Try accessing via nitter or alternative
    await page.goto('https://xcancel.com/denohawari');
    await page.waitForTimeout(8000);
  }
  
  // Take full page screenshot
  await page.screenshot({ path: '/root/.openclaw/workspace/deno_posts.png', fullPage: true });
  console.log('Posts screenshot saved');
  
  await browser.close();
  console.log('Done!');
})();
