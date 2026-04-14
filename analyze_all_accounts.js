const { chromium } = require('playwright-core');
const fs = require('fs');

const CONNECT_URL = 'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.xIZEPooXrfD389MI11tMmARLeXMIbSySRW1UK03s3F_VET2mN21bCQ.6f7vhKOxiyX5je9D.e7YLIShvaJYUICGj1D894z6qokTJ6USLHZdGB0r22uLM6Gpq-wJeKRytfk0lal8XIbeIdoTg4QroYlWPmyha3lxtjRRdC5f3ppYQiLlqSZsOreVIDabYwGeHYVUG8YeLSCpWtFwcIeyegdhBm4JI6x9oEaZVL8bm710PcVgt_PalW40y9bip5efXEte26yiNQ-e1XDThsQgP4ZsCt4hsQzD7-WwGovVBYwCXWM1M_EMBlyODCOXX0WvciONHwq3n2JdA6VWjHJjR_OCAB5BD5eMczHwW-oIv4oe_dzar4EhnQwVmeVjhP4GZ0d_W7bwA0x48OepA58dkTLVcHnU0J3n3hyZ4c-1ERaPFSDK4pTLu_TpbdvKjy6NeomHG9249V8GFp4AL-6tdF6ZE4A99s8xWc9aYT6UZ_k0pfBFUlzo89M-AfSqzivXo2eQJvu1c.BpV92KlZyv-NklXtNW-NSA';

const ACCOUNTS = ['DtcMamun', 'sypr3me', 'denohawari'];

async function analyzeAccount(browser, account) {
  console.log(`\n=== Analyzing @${account} ===`);
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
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
  
  await page.goto(`https://x.com/${account}`);
  await page.waitForTimeout(5000);
  
  const allTweets = [];
  let pageNum = 1;
  let reachedOld = false;
  
  // Initial screenshot
  await page.screenshot({ path: `/root/.openclaw/workspace/${account}_p${pageNum}.png`, fullPage: true });
  console.log(`Screenshot ${pageNum} saved`);
  
  // Extract tweets function
  const extractTweets = async () => {
    return await page.evaluate(() => {
      const results = [];
      const articles = document.querySelectorAll('article[data-testid="tweet"]');
      
      articles.forEach(article => {
        try {
          // Get tweet text
          const textEl = article.querySelector('[data-testid="tweetText"]');
          const text = textEl ? textEl.innerText : '';
          
          // Skip if retweet (has retweet header)
          const retweetHeader = article.querySelector('[data-testid="socialContext"]');
          if (retweetHeader && retweetHeader.textContent.includes('reposted')) {
            return;
          }
          
          // Get date
          const timeEl = article.querySelector('time');
          const date = timeEl ? timeEl.getAttribute('datetime') : '';
          
          // Get engagement numbers
          const getCount = (testid) => {
            const el = article.querySelector(`[data-testid="${testid}"]`);
            if (!el) return '0';
            const text = el.textContent || '0';
            // Parse K/M numbers
            if (text.includes('K')) return text;
            if (text.includes('M')) return text;
            return text.replace(/[^0-9]/g, '') || '0';
          };
          
          const replies = getCount('reply');
          const retweets = getCount('retweet');
          const likes = getCount('like');
          
          // Check for images/videos
          const hasMedia = article.querySelector('[data-testid="tweetPhoto"], [data-testid="videoPlayer"]') !== null;
          
          // Check if thread (has "Show more" or multiple tweet indicators)
          const showMore = article.querySelector('div[dir="ltr"]')?.textContent?.includes('Show more') || false;
          
          results.push({
            text: text.substring(0, 400),
            date,
            replies,
            retweets,
            likes,
            hasMedia,
            isThread: showMore
          });
        } catch (e) {}
      });
      
      return results;
    });
  };
  
  // Collect tweets from initial load
  let tweets = await extractTweets();
  allTweets.push(...tweets);
  console.log(`Found ${tweets.length} tweets initially`);
  
  // Scroll and collect more
  for (let scroll = 0; scroll < 60; scroll++) {
    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 2500));
    await page.waitForTimeout(3000);
    
    // Get new tweets
    tweets = await extractTweets();
    
    // Add unique tweets
    const beforeCount = allTweets.length;
    tweets.forEach(tweet => {
      if (!allTweets.some(t => t.text === tweet.text && t.date === tweet.date)) {
        allTweets.push(tweet);
      }
    });
    
    // Check for old tweets (before November 2024)
    const oldestTweet = allTweets[allTweets.length - 1];
    if (oldestTweet?.date) {
      const tweetDate = new Date(oldestTweet.date);
      if (tweetDate < new Date('2024-11-01')) {
        console.log(`Reached pre-November tweets (${oldestTweet.date.substring(0, 10)}) - stopping`);
        reachedOld = true;
        break;
      }
    }
    
    // Screenshot every 15 scrolls
    if (scroll > 0 && scroll % 15 === 0) {
      pageNum++;
      await page.screenshot({ path: `/root/.openclaw/workspace/${account}_p${pageNum}.png`, fullPage: true });
      console.log(`Progress: ${allTweets.length} tweets, screenshot ${pageNum} saved`);
    }
    
    // Stop if no new tweets for 5 consecutive scrolls
    if (allTweets.length === beforeCount) {
      if (scroll % 5 === 0) console.log(`No new tweets on scroll ${scroll}`);
    }
  }
  
  // Final screenshot
  pageNum++;
  await page.screenshot({ path: `/root/.openclaw/workspace/${account}_p${pageNum}_final.png`, fullPage: true });
  
  await context.close();
  
  console.log(`✓ Total tweets collected: ${allTweets.length}`);
  
  return {
    account,
    totalTweets: allTweets.length,
    tweets: allTweets,
    reachedOld
  };
}

(async () => {
  console.log('Starting comprehensive analysis of all 3 accounts...\n');
  
  const browser = await chromium.connectOverCDP(CONNECT_URL);
  
  const results = [];
  
  for (const account of ACCOUNTS) {
    try {
      const result = await analyzeAccount(browser, account);
      results.push(result);
      
      // Save individual account data
      fs.writeFileSync(
        `/root/.openclaw/workspace/${account}_full_analysis.json`,
        JSON.stringify(result, null, 2)
      );
      console.log(`✓ Saved ${account}_full_analysis.json`);
      
    } catch (err) {
      console.error(`Error analyzing @${account}:`, err.message);
      results.push({ account, error: err.message, tweets: [] });
    }
  }
  
  await browser.close();
  
  // Create combined summary
  const summary = {
    analysisDate: new Date().toISOString(),
    accounts: results.map(r => ({
      account: r.account,
      totalTweets: r.totalTweets,
      reachedOld: r.reachedOld,
      error: r.error || null
    }))
  };
  
  fs.writeFileSync(
    '/root/.openclaw/workspace/all_accounts_summary.json',
    JSON.stringify(summary, null, 2)
  );
  
  console.log('\n=== Analysis Complete ===');
  console.log('Files created:');
  results.forEach(r => {
    console.log(`- ${r.account}_full_analysis.json (${r.totalTweets} tweets)`);
    console.log(`- ${r.account}_p1.png, p2.png, etc.`);
  });
  console.log('- all_accounts_summary.json');
  
})();
