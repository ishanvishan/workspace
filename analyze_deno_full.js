const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.lvm2kbbGrR5h1DYGLlgWGJofVnZLPBbAneJQjsUXcOgBLl53MkL3Eg.l79pKtCvH2c3vHz8.KqCbRI6VRz1w_30nQ-IjyTz6sPSP5z2c-xB2yCx2C2PNxl0qfcqwUvhin1-w_0AZxuV49i_Nt8BgPIVW4oQprljX6EmL8RAayJKoXWoou2a9cbFntLGOXdOz4NJeegg64f1jozqN23E9phabOYeqLvoCsOj70BRoBa88FStkCNBwLnG_d-_uXLmnhadxTwQVz83P58wSl1z_gGgkG9xL_exOKTbwln8eqkhSaOXrbWyUwrtwI6ZEmJp-tKLaxjT6dY_GSNup6iXsg76PfhtV8tvewQZ9ys-Br1Ivyf72FEORBtpWAAsjL2y-AjT4t7iOQuDRabZtmYaKrvO16UbizpIp3ixuY412r_MbyvJXCF_t3GDB01AglhWesl3gE_br-Pgn35rFdO8mNgyX9MxcqMGHsBBZQ279eg1BJGGGcMhr2tVUull-1s75QdDsGHKk.xxhNhZbGN0eAvnRkIRb9UQ'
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
  
  console.log('Analyzing @denohawari (now unblocked)...');
  await page.goto('https://x.com/denohawari');
  await page.waitForTimeout(8000);
  
  // Full profile screenshot
  await page.screenshot({ path: '/root/.openclaw/workspace/deno_analysis.png', fullPage: true });
  console.log('Full profile screenshot saved');
  
  // Get profile info
  const name = await page.locator('[data-testid="UserName"]').first().textContent().catch(() => 'N/A');
  const bio = await page.locator('[data-testid="UserDescription"]').textContent().catch(() => 'N/A');
  const location = await page.locator('[data-testid="UserLocation"]').textContent().catch(() => 'N/A');
  const website = await page.locator('[data-testid="UserUrl"]').textContent().catch(() => 'N/A');
  
  console.log('\n=== @denohawari Profile ===');
  console.log('Name:', name);
  console.log('Bio:', bio);
  console.log('Location:', location);
  console.log('Website:', website);
  
  // Get stats
  const following = await page.locator('a[href$="/following"] span span').first().textContent().catch(() => 'N/A');
  const followers = await page.locator('a[href$="/followers"] span span').first().textContent().catch(() => 'N/A');
  
  console.log('Following:', following);
  console.log('Followers:', followers);
  
  // Analyze recent tweets
  console.log('\n=== Recent Tweets Analysis ===');
  
  const tweets = await page.locator('[data-testid="tweet"]').all();
  console.log(`Found ${tweets.length} tweets on page`);
  
  for (let i = 0; i < Math.min(tweets.length, 5); i++) {
    const tweet = tweets[i];
    const text = await tweet.locator('[data-testid="tweetText"]').textContent().catch(() => 'No text');
    const hasImage = await tweet.locator('[data-testid="tweetPhoto"]').count() > 0;
    const likes = await tweet.locator('[data-testid="like"]').textContent().catch(() => '0');
    const retweets = await tweet.locator('[data-testid="retweet"]').textContent().catch(() => '0');
    const replies = await tweet.locator('[data-testid="reply"]').textContent().catch(() => '0');
    
    console.log(`\nTweet ${i + 1}:`);
    console.log(`  Text: ${text.substring(0, 100)}...`);
    console.log(`  Has image: ${hasImage}`);
    console.log(`  Engagement: ${replies} replies, ${retweets} retweets, ${likes} likes`);
  }
  
  // Check if there's a pinned tweet
  const pinnedLabel = await page.locator('span:has-text("Pinned")').first().isVisible().catch(() => false);
  if (pinnedLabel) {
    console.log('\n✓ Has pinned tweet');
  }
  
  await browser.close();
  console.log('\nAnalysis complete!');
})();
