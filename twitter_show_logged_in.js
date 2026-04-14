const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.qO2BubcYbAfwx4DcJ_eZ9c3R2mrDnzAw0HLPDQ8LhstVbaRTk7eEyA.7bWHc9m4Pi8hqp7r.zTCdEzQUwM01eXVbxWQxSr9u3_mnOnnWgD1zgGQ2IutsLjw8F2wQTERVOBQ4nOtPbYUFywiWSqpgZqmzDgZwLtJkAc4JWtQ8pqp9UufkY9KUuSsK34pJCzlniUMyW-h85NpDGTPjTtjQQQUIJqK7A41SdsYsJSh0ODNnEXK7IY1PD4SN5QxIlnSO0PykOOpekgJG6AFJc23kYC2GdqskC7uxsOL7EICcqlX1sjJqFZn_bSwmDGdgaZaMdG-BCjcBWLRNeeugm8y7IUmu6OXzno3sOq2hwiCMjH9yNjlOjo0QoiRFu12JRwOQs-WqQzfXjBCFf2vBtgeEyFZfF8jnKqC6b2Z6NdIqXixNxMdXVvdMSwHjSDQNv3aagJ8AxqMjciLPzbU0d0zG4L3GLTw3tgcP6IuRsfwebk-yBgu9X822AysxTaEuxCDuIDRK0ziL.uVaLtIMhbC1ZPiZ8zY1BhQ'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to Twitter and set cookies for auth
  await page.goto('https://x.com');
  await page.waitForTimeout(5000);
  
  // Set the auth cookies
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
  
  // Reload with cookies
  await page.reload();
  await page.waitForTimeout(8000);
  
  // Take screenshot of home feed
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_logged_in_home.png' });
  console.log('Home screenshot saved');
  
  // Navigate to profile
  await page.goto('https://x.com/shayannmo');
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/root/.openclaw/workspace/twitter_logged_in_profile.png', fullPage: true });
  console.log('Profile screenshot saved');
  
  await browser.close();
})();
