const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP(
    'wss://connect.usw2.browserbase.com/?signingKey=eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2R0NNIn0.rfHLrllSx-z3IJ7QgHmOzqee-1ff10NVBtahVW86fa6Em_0t7e_nMg.noKs2bKKcQZwUxjF.MFwDHsEfWTsxWdPgbeGsa3a-cAPL7Srr7xoXwCAL8vuEF2gT-JM7ZEJbP1_Ra1dLTgp8rmy6wbd8BLQtIb_D1pMopZlAD__WORt7hN5zhut1AfkABqq-A-TjTSZ3C4MWn0FlQ4I2dbC8v91J0JZ3MUnvVE_w9zoZb3HGbApR7a2MD5SGNVChtY7TkzUI8rh8GV-rZLR1ka7Vtb6DCDydQAc_NwaM5vMLi35C7MVH6mL7bI1bQB0KRjsIDVyLzQFDDN3DBmz6YTCc9ol4IeoCjdFNprMllflfzximWQpPqkNQZ8GvvDtTu22Of1f3cx5DYHKYbG4XZDjxPTzdmBc4ficfARyXelKL4R9nS6USm7aJbsIzIRjCRD3z4XupSxUSuF_yZkPzylsapdCVqEIVYN8mC_zR4qf35eRF90l-uckq2IUeEPeoadSjEUU49R-3.Z_nb8U5P7AbWMs6uWCu4dw'
  );
  
  const context = browser.contexts()[0] || await browser.newContext();
  const page = context.pages()[0] || await context.newPage();
  
  // Navigate to a simple site
  await page.goto('https://example.com');
  await page.waitForTimeout(3000);
  
  const title = await page.title();
  const url = page.url();
  
  console.log('SUCCESS! Browserbase skill is working.');
  console.log(`Title: ${title}`);
  console.log(`URL: ${url}`);
  
  await page.screenshot({ path: '/root/.openclaw/workspace/test_browserbase.png' });
  console.log('Screenshot saved to test_browserbase.png');
  
  await browser.close();
})();
