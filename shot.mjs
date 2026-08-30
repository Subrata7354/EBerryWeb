export default async function run(page) {
  const card = page.locator('.category-card').nth(1); // Men
  await card.click();
  await page.waitForSelector('.category-items', { timeout: 10000 });
  const heading = await page.locator('.category-items-heading h3').innerText();
  const count = await page.locator('.category-items .product-card').count();
  await page.screenshot({ path: 'c:/Users/subra/eberry/category-items.png' });
  return { heading, count };
}
