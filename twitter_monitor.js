#!/usr/bin/env node
/**
 * Twitter Account Monitor
 * Checks @DtcMamun, @sypr3me, @denohawari for new tweets every 6 hours
 * Compares against previous state and reports new tweets
 */

const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const ACCOUNTS = ['DtcMamun', 'sypr3me', 'denohawari'];
const DATA_FILE = '/root/.openclaw/workspace/twitter_monitor_state.json';
const AUTH_TOKEN = 'fff3a64d4e264e5cde5ac0864cb4bb42de42e152';
const CT0 = 'b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77';

// Load previous state
function loadState() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return {};
  }
}

// Save state
function saveState(state) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2));
}

// Extract tweets from page
async function extractTweets(page) {
  // Wait for tweets to load
  await page.waitForSelector('article[data-testid="tweet"]', { timeout: 15000 }).catch(() => {});
  
  return await page.evaluate(() => {
    const results = [];
    const articles = document.querySelectorAll('article[data-testid="tweet"]');
    
    articles.forEach(article => {
      try {
        // Get tweet text - try multiple selectors
        let textEl = article.querySelector('[data-testid="tweetText"]');
        // Fallback to aria labels or inner text
        if (!textEl) {
          const textContainer = article.querySelector('div[dir="auto"]');
          if (textContainer) textEl = textContainer;
        }
        const text = textEl ? textEl.innerText : '';
        
        // Skip retweets - check for social context
        const socialContext = article.querySelector('[data-testid="socialContext"]');
        if (socialContext && socialContext.textContent.toLowerCase().includes('reposted')) {
          return;
        }
        
        // Get date from time element
        const timeEl = article.querySelector('time');
        const date = timeEl ? timeEl.getAttribute('datetime') : '';
        
        // Get engagement numbers - look for buttons with aria labels
        const getCount = (labelPattern) => {
          const buttons = article.querySelectorAll('button');
          for (const btn of buttons) {
            const ariaLabel = btn.getAttribute('aria-label') || '';
            if (ariaLabel.includes(labelPattern)) {
              // Extract number from aria label (e.g., "89 Likes" -> "89")
              const match = ariaLabel.match(/(\d+[KMB]?)/);
              return match ? match[1] : '0';
            }
          }
          return '0';
        };
        
        const replies = getCount('Repl');
        const retweets = getCount('Repost');
        const likes = getCount('Like');
        
        // Check for media
        const hasMedia = article.querySelector('[data-testid="tweetPhoto"], [data-testid="videoPlayer"]') !== null;
        
        // Only add if we have text and date
        if (text && date) {
          results.push({
            text: text.substring(0, 300),
            date,
            replies,
            retweets,
            likes,
            hasMedia
          });
        }
      } catch (e) {}
    });
    
    return results;
  });
}

async function checkAccount(browser, account, previousTweets) {
  console.log(`\nChecking @${account}...`);
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  // Set auth cookies
  await context.addCookies([
    { name: 'auth_token', value: AUTH_TOKEN, domain: '.x.com', path: '/', httpOnly: true, secure: true },
    { name: 'ct0', value: CT0, domain: '.x.com', path: '/', secure: true }
  ]);
  
  try {
    // Navigate with longer timeout
    await page.goto(`https://x.com/${account}`, { timeout: 45000, waitUntil: 'networkidle' });
    
    // Wait for content to load
    await page.waitForTimeout(8000);
    
    const currentTweets = await extractTweets(page);
    console.log(`Found ${currentTweets.length} tweets on page`);
    
    // Find new tweets by comparing text+date
    const newTweets = [];
    for (const tweet of currentTweets) {
      const isNew = !previousTweets.some(prev => 
        prev.text === tweet.text && prev.date === tweet.date
      );
      if (isNew) {
        newTweets.push(tweet);
      }
    }
    
    await context.close();
    
    return {
      account,
      allTweets: currentTweets,
      newTweets,
      checkedAt: new Date().toISOString()
    };
    
  } catch (err) {
    await context.close();
    console.error(`Error checking @${account}:`, err.message);
    return { account, error: err.message, allTweets: previousTweets, newTweets: [] };
  }
}

async function main() {
  console.log('=== Twitter Monitor Check ===');
  console.log('Time:', new Date().toISOString());
  
  const state = loadState();
  const results = [];
  let hasNewTweets = false;
  
  // Launch browser
  const browser = await chromium.launch();
  
  for (const account of ACCOUNTS) {
    const previousTweets = state[account] || [];
    const result = await checkAccount(browser, account, previousTweets);
    
    // Update state
    state[account] = result.allTweets;
    results.push(result);
    
    if (result.newTweets && result.newTweets.length > 0) {
      hasNewTweets = true;
      console.log(`✓ @${account}: ${result.newTweets.length} NEW tweets`);
    } else {
      console.log(`- @${account}: No new tweets`);
    }
  }
  
  await browser.close();
  
  // Save updated state
  saveState(state);
  
  // Report new tweets
  if (hasNewTweets) {
    console.log('\n=== NEW TWEETS FOUND ===');
    
    for (const result of results) {
      if (result.newTweets && result.newTweets.length > 0) {
        console.log(`\n@${result.account}:`);
        result.newTweets.forEach((tweet, i) => {
          console.log(`  ${i + 1}. ${tweet.text.substring(0, 100)}...`);
          console.log(`     📅 ${tweet.date} | ❤️ ${tweet.likes} | 🔄 ${tweet.retweets}`);
        });
      }
    }
    
    // Exit with code 1 to signal new tweets (for cron notification)
    process.exit(1);
  } else {
    console.log('\nNo new tweets from any account.');
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Monitor error:', err);
  process.exit(2);
});
