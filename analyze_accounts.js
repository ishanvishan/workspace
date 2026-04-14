const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.lmFmre4hpNy8lhjjmXVgIPF58ktwG9SIPTAkxgbH1dzUpvHQ-iStpQ.JmpI7z5giY0fDgiu.Kojh-Ky0wUK_NUxBQEi7cEOpoUOgHO4pQ_yLasIE4xetFwWc-PIRvBen-XtmIV-ZHezjFal2_OHVQkLFL_IrS80c9BEhxUYnDgOaoqudMUu-Deom7_i1ttBInFzmPzJlQ-yyv9CnGGN34EICUR4qWj1hz7RqUe6x4qoPJtppYbZ5U2POZyrrvgi_dpdkXaaW8rJ-0v67g4E0jV-vjFAv-jVHorfi6o1gdGHosxEJT6NQVqmtG-9p_B6qJ9KV6pKcpVaho2vV9fIWjFCmflvjZRH2RUjvfMuswYY2E-ynoRuUwxoPZCiARXSzTMe3r9qo9Sg3T9eiWQSqjFWLsmyCom55Cn146SFZL9b-kRZLIBxWy8c66Rd8JqSUKqIl0sQz_PEOc62LVzyJ2khGh392v7EwpXVWLpDwTjHwv_SkcllakbixBL-9lCwWwRm8-7AC.I_6c1Uca_N1n1RqHTqsZZA'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Set auth cookies for logged-in access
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
  
  const accounts = ['DtcMamun', 'sypr3me', 'denohawari'];
  
  for (const account of accounts) {
    console.log(`Analyzing @${account}...`);
    
    await page.goto(`https://x.com/${account}`);
    await page.waitForTimeout(8000);
    
    // Full page screenshot
    await page.screenshot({ path: `/root/.openclaw/workspace/analysis_${account}.png`, fullPage: true });
    console.log(`✓ Screenshot saved: analysis_${account}.png`);
    
    // Get profile info
    const profileName = await page.locator('[data-testid="UserName"]').textContent().catch(() => 'N/A');
    const bio = await page.locator('[data-testid="UserDescription"]').textContent().catch(() => 'N/A');
    const followers = await page.locator('a[href$="/followers"] span span').textContent().catch(() => 'N/A');
    
    console.log(`  Name: ${profileName.substring(0, 50)}...`);
    console.log(`  Bio: ${bio.substring(0, 100)}...`);
    console.log(`  Followers: ${followers}`);
    console.log('');
  }
  
  await browser.close();
  console.log('All accounts analyzed!');
})();
