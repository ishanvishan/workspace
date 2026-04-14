const { chromium } = require('playwright-core');
const fs = require('fs');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.k-gkVJgflHnCpS2bDOkwPxaAb-EszmmN2M8_F57B2cyxcxW9Be1lpA.e6e2OLVG215v7jw2.zHqdv1czlkjo_Ka1J6__qyjjlR12oB5K_ZAnU0t3R75oVglMZVoCl3n2BXtNaTuXOtZ1Z3pfrKipK_LGRJX6ik16VVTZM1VEORQ7rfZ0wZoxwv0qOoE-GHTtGoCxJ6d-pxMZ_ERf-Qc3VWI3MXUcQ7YwGrYwuPconQmefvCfWlRoYoG2LsfcIlDiJxMEBXwEJBdLyo_m9YfpIti9KeAv_UBUWf5NFo3vLRdFnyBAT9M1D5T72lNl0HZQPBRzoJmSAQxx8umiTZEFLZ21fNbgNZm6Rbnu3tDtVsrAg_HbAiZ0JkMAItuK7yDqAwhm9UjIEU33vfFI2gXrIzvhhDGAJHZczzFCKUDDYQZQ-KluIhuMD-a8TbzPFfiLBSWf6r6e1tB2Gg2NgpZpYtyM22E3Ea-HTqraowgzTXRQ2e_EgkToW8lRRlrk8KukmsNbCI5A.i5bisP2KQMjOHlAwR05RSg'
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
  
  const account = 'DtcMamun';
  const cutoffDate = new Date('2024-11-01'); // November 2024
  
  console.log(`Starting deep analysis of @${account}...`);
  await page.goto(`https://x.com/${account}`);
  await page.waitForTimeout(5000);
  
  const tweets = [];
  let scrollCount = 0;
  let reachedCutoff = false;
  let lastTweetCount = 0;
  let noNewTweetsCount = 0;
  
  // Scroll and collect tweets
  while (scrollCount < 100 && !reachedCutoff && noNewTweetsCount < 5) {
    // Get all visible tweets
    const tweetElements = await page.locator('[data-testid="tweet"]').all();
    console.log(`Scroll ${scrollCount}: Found ${tweetElements.length} tweets`);
    
    // Process tweets
    for (let i = 0; i < tweetElements.length; i++) {
      try {
        const tweet = tweetElements[i];
        
        // Check if we already have this tweet
        const tweetId = await tweet.getAttribute('data-testid').catch(() => null);
        if (tweets.some(t => t.id === tweetId)) continue;
        
        // Get tweet text
        const text = await tweet.locator('[data-testid="tweetText"]').textContent().catch(() => '');
        
        // Skip if no text
        if (!text) continue;
        
        // Get date
        const timeElement = await tweet.locator('time').first();
        const datetime = await timeElement.getAttribute('datetime').catch(() => null);
        
        if (datetime) {
          const tweetDate = new Date(datetime);
          
          // Check if before cutoff
          if (tweetDate < cutoffDate) {
            console.log(`Reached cutoff date: ${datetime}`);
            reachedCutoff = true;
            break;
          }
          
          // Get engagement
          const replies = await tweet.locator('[data-testid="reply"]').textContent().catch(() => '0');
          const retweets = await tweet.locator('[data-testid="retweet"]').textContent().catch(() => '0');
          const likes = await tweet.locator('[data-testid="like"]').textContent().catch(() => '0');
          
          // Check for images
          const hasImage = await tweet.locator('[data-testid="tweetPhoto"]').count() > 0;
          
          // Check if thread
          const showMore = await tweet.locator('text=Show more').count() > 0;
          
          tweets.push({
            id: tweetId,
            date: datetime,
            text: text.substring(0, 280),
            replies: replies,
            retweets: retweets,
            likes: likes,
            hasImage: hasImage,
            isThread: showMore
          });
        }
      } catch (err) {
        // Skip problematic tweets
      }
    }
    
    // Check if we got new tweets
    if (tweets.length === lastTweetCount) {
      noNewTweetsCount++;
    } else {
      noNewTweetsCount = 0;
    }
    lastTweetCount = tweets.length;
    
    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 3000));
    await page.waitForTimeout(3000);
    scrollCount++;
    
    if (scrollCount % 10 === 0) {
      console.log(`Progress: ${tweets.length} tweets collected`);
    }
  }
  
  console.log(`\nTotal tweets collected: ${tweets.length}`);
  
  // Save raw data
  fs.writeFileSync(`/root/.openclaw/workspace/${account}_tweets.json`, JSON.stringify(tweets, null, 2));
  console.log(`Saved to ${account}_tweets.json`);
  
  // Create analysis
  const analysis = {
    account: account,
    totalTweets: tweets.length,
    dateRange: {
      newest: tweets[0]?.date || 'N/A',
      oldest: tweets[tweets.length - 1]?.date || 'N/A'
    },
    highPerformers: tweets.filter(t => {
      const likes = parseInt(t.likes?.replace(/[^0-9]/g, '') || '0');
      return likes >= 100;
    }),
    withImages: tweets.filter(t => t.hasImage).length,
    threads: tweets.filter(t => t.isThread).length
  };
  
  fs.writeFileSync(`/root/.openclaw/workspace/${account}_analysis.json`, JSON.stringify(analysis, null, 2));
  console.log(`Analysis saved to ${account}_analysis.json`);
  
  await browser.close();
  console.log('Done with @DtcMamun!');
})();
