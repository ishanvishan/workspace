const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.hJ-ryWHmqpEJwEtKwTYy0rjn99OhAoo54Pt6r2tIm-VEKkkRrNKumw.Pe3Tt8CLTVsXlb83.9gl9-YtXVwCG5dCA8r2vQH9kfUvvonOoeiBj5mOua-qCCjWpYF430x6hyhP-_L9-v6hXIEXE8Gu4x0rhqLdhpEQglQdO8Y9q9sJc9RLBWtx-z5Fdpm07VC3BLLEdLX68obX7b7PPfB1RxlZoTtq_MPI7rKaNlSFXL2W73mYymzuwUMzB1_rmes7sskyMgb9xhyCy0ddnB90-4i_XyKik6V5VFuZLBGE4e6GD_P6CU2yMrmAlCbxyBYsBW2q84l6EEJbeMOxGtkXD-qTUOLMffxTnjrA54pPumvNno9vHOBiQB5sWTvO0SH-0i2EdZM8JkD3s4PTV0JT0jbZo4VvyWQ9u-N6fuOuTJetJBnaLjIH1NXkfpVr8nHM00jNVKxp6GX9Z0bppahW_zlilMG0G6pVLngEe-yGS71zZZYZydMeoF4dzUrrNsN7BqfSgE-p7.OsI9RCZbQCiMA4ofE22pOg'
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
  
  // Go to Twitter home
  await page.goto('https://x.com/home');
  await page.waitForTimeout(5000);
  
  // Click on "What's happening?" to compose
  await page.click('[data-testid="tweetTextarea_0_label"]');
  await page.waitForTimeout(1000);
  
  // Type the tweet
  const tweetText = "Testing automated tweet posting - Bird CLI successfully configured and working! 🚀";
  await page.keyboard.type(tweetText);
  await page.waitForTimeout(1000);
  
  // Click Post button
  await page.click('[data-testid="tweetButtonInline"]');
  await page.waitForTimeout(5000);
  
  console.log('Tweet posted successfully!');
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_after_tweet.png' });
  
  await browser.close();
})();
