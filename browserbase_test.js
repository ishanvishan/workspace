const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.DfeJGQ_7Id-fHqIXXeKfqzzl7b6R9m_95L8B0ZVxm3ycHFjy2PKGNg.1Mf_cqP1y7t9E83q.7sWFqGRJvNnNs_Fb8Txa09lELGDtReKYqE0A2MF3T49osbRIvfFB1NKRpSY1Fr_I8hmGR1F7f-SkeDPE94NnPV6yB4hj3vya2VJ6OAvPSEgs0_ed4-3b69-aCxKPdzShIZY7LN2eobyzYrRKvriFc5wwRE4S0kZ6O7tD94sJYEmMXRJ83FFFQ7yhiWXv5YGz7-oBMrO8tXjN-OHWQP5zCLc_p-SlpmtfG0X06fXlKg8vZyH3xoVwcxrdxhUQ8UhJ5VZgEoOy0xf6OMN47HDWYMHAK2FG-Mr0XeoGBa42qbyXBK4NHEkrK6Vx8P60lLBfqgL8mZFG-envI2bwvMiGo9cBca3zKlhLikTl1QEc393Wl_-PocinxRARhw2q2deIDW9lIc4-LX7dzKPt4_9EKGkNhNtUmuGArPXgvH49B-SOvUE8DaP38DxDoB2IVxsp.P7aAdDGBf-ijIukGWVFcnA'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  await page.goto('https://x.com/login');
  
  // Wait for page to load
  await page.waitForTimeout(5000);
  
  // Check if we're on the login page
  const title = await page.title();
  console.log('Page title:', title);
  
  // Take screenshot
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_login.png' });
  console.log('Screenshot saved');
  
  await browser.close();
})();
