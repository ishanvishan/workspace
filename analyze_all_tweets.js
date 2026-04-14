const { chromium } = require('playwright-core');
const fs = require('fs');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.k-gkVJgflHnCpS2bDOkwPxaAb-EszmmN2M8_F57B2cyxcxW9Be1lpA.e6e2OLVG215v7jw2.zHqdv1czlkjo_Ka1J6__qyjjlR12oB5K_ZAnU0t3R75oVglMZVoCl3n2BXtNaTuXOtZ1Z3pfrKipK_LGRJX6ik16VVTZM1VEORQ7rfZ0wZoxwv0qOoE-GHTtGoCxJ6d-pxMZ_ERf-Qc3VWI3MXUcQ7YwGrYwuPconQmefvCfWlRoYoG2LsfcIlDiJxMEBXwEJBdLyo_m9YfpIti9KeAv_UBUWf5NFo3vLRdFnyBAT9M1D5T72lNl0HZQPBRzoJmSAQxx8umiTZEFLZ21fNbgNZm6Rbnu3tDtVsrAg_HbAiZ0JkMAItuK7yDqAwhm9UjIEU33vfFI2gXrIzvhhDGAJHZczzFCKUDDYQZQ-KluIhuMD-a8TbzPFfiLBSWf6r6e1tB2Gg2NgpZpYtyM22E3Ea-HTqraowgzTXRQ2e_EgkToW8lRRlrk8KukmsNbCI5A.i5bisP2KQMjOHlAwR05RSg'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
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
  console.log(`Deep analysis of @${account} - collecting screenshots...`);
  
  await page.goto(`https://x.com/${account}`);
  await page.waitForTimeout(8000);
  
  // Screenshot page 1 (top of profile)
  await page.screenshot({ path: `/root/.openclaw/workspace/${account}_page1.png`, fullPage: true });
  console.log('Page 1 captured (top)');
  
  // Extract visible tweet data
  const extractTweets = async () => {
    return await page.evaluate(() => {
      const tweets = [];
      const tweetElements = document.querySelectorAll('article[data-testid="tweet"]');
      
      tweetElements.forEach(tweet => {
        try {
          // Get text
          const textElement = tweet.querySelector('[data-testid="tweetText"]');
          const text = textElement ? textElement.innerText : '';
          
          // Get date
          const timeElement = tweet.querySelector('time');
          const date = timeElement ? timeElement.getAttribute('datetime') : '';
          
          // Get engagement
          const getEngagement = (testid) => {
            const el = tweet.querySelector(`[data-testid="${testid}"]`);
            return el ? el.textContent : '0';
          };
          
          const replies = getEngagement('reply');
          const retweets = getEngagement('retweet');
          const likes = getEngagement('like');
          
          // Check for images
          const images = tweet.querySelectorAll('[data-testid="tweetPhoto"]').length > 0;
          
          tweets.push({
            text: text.substring(0, 300),
            date: date,
            replies,
            retweets,
            likes,
            hasImages: images
          });
        } catch (e) {}
      });
      
      return tweets;
    });
  };
  
  let allTweets = await extractTweets();
  console.log(`Found ${allTweets.length} tweets on page 1`);
  
  // Scroll and collect more
  let scrollCount = 0;
  const maxScrolls = 50;
  
  while (scrollCount < maxScrolls) {
    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 2000));
    await page.waitForTimeout(4000);
    
    // Get new tweets
    const newTweets = await extractTweets();
    
    // Add only new unique tweets
    newTweets.forEach(tweet => {
      if (!allTweets.some(t => t.text === tweet.text && t.date === tweet.date)) {
        allTweets.push(tweet);
      }
    });
    
    scrollCount++;
    
    if (scrollCount % 5 === 0) {
      console.log(`Scroll ${scrollCount}: ${allTweets.length} total tweets`);
      // Screenshot every 5 scrolls
      await page.screenshot({ path: `/root/.openclaw/workspace/${account}_page${(scrollCount/5)+1}.png`, fullPage: true });
    }
    
    // Check for November cutoff (2024-11)
    const oldestTweet = allTweets[allTweets.length - 1];
    if (oldestTweet?.date && oldestTweet.date.startsWith('2024-10')) {
      console.log('Reached October 2024 - stopping');
      break;
    }
  }
  
  console.log(`\nTotal tweets collected: ${allTweets.length}`);
  
  // Save data
  fs.writeFileSync(`/root/.openclaw/workspace/${account}_data.json`, JSON.stringify(allTweets, null, 2));
  
  // Create analysis summary
  const analysis = {
    account: account,
    totalTweets: allTweets.length,
    tweetsWithImages: allTweets.filter(t => t.hasImages).length,
    highEngagement: allTweets.filter(t => {
      const likes = parseInt(t.likes?.replace(/[^0-9]/g, '') || '0');
      return likes > 50;
    }),
    sampleTweets: allTweets.slice(0, 10)
  };
  
  fs.writeFileSync(`/root/.openclaw/workspace/${account}_summary.json`, JSON.stringify(analysis, null, 2));
  console.log('Analysis complete!');
  
  await browser.close();
})();
