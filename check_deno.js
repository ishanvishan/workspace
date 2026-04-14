const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.b0v3cxIWhDlVc2QUQCEiD_7wxSklebuxyrA_pckBI7LOM4G-DFaWkQ.GJbWNJBWv0cmbo4U.KlExpuy19TO69sbcwFB6GfF8LmHaQ1QS98zVKaIBxp__hbDpy-eX23qLAVYc0c7vf4iJZj-8ie8FlLLAeom2obbIt5BAzyzfwaQrNVCy7kJR5uXUvWMiz_a-PGImrwSeiKqFWxKl3Qui4IvpdAWH7YEmKT8Jqq56n36lHb9bjSqVjFsDWuoWNCfymiPmXCV9mu9wq73Y0D8ml92r-ZzsBww8D2Ki8e879kyqqLSAdKA-UTp80l4yZEMVhl3VmDDyav9oBjQHaxUQuBhModbpEJixB4qucL9tUGg5sQGObBrCtzoWt901_DFCPxFUrVw6LPZKhEBUHqtuocA2YwQYawYjSYNaIGSSCl5COpvd3ijDDF0lHHnjxA93UcosgFs1CjlIrSvSiubwDuMFbGk3Jl_4bWqV3XFhR1Pfz_o45owvIcbFTHZOOdR5parHZwTn.IlE6qo37JFTwx2JwK6Tk3g'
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
  
  console.log('Checking @denohawari profile...');
  await page.goto('https://x.com/denohawari');
  await page.waitForTimeout(10000);
  
  // Take screenshot
  await page.screenshot({ path: '/root/.openclaw/workspace/denohawari_check.png', fullPage: true });
  
  // Check page content for any blocking message
  const pageText = await page.content();
  const hasBlocked = pageText.includes('blocked') || pageText.includes('suspended') || pageText.includes('unavailable');
  const hasPrivate = pageText.includes('private') || pageText.includes('Only confirmed followers');
  
  console.log('Has blocked message:', hasBlocked);
  console.log('Has private message:', hasPrivate);
  console.log('URL:', page.url());
  
  await browser.close();
})();
