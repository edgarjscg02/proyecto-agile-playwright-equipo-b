import { test, expect } from '@playwright/test';

test('Happy Path Visualizacion Y Borrado En Carrito', async ({ page }, testInfo) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: 'Products' }).click();
  const adFrame = page.frames().find(f => {
    const n = f.name();
    return typeof n === 'string' && n.startsWith('aswift_');
  });
  if (adFrame) {
    const closeBtn = adFrame.getByRole('button', { name: 'Close ad' });
    try {
      if (await closeBtn.isVisible()) {
        await closeBtn.click();
      }
    } catch (e) {
      // ignore errors interacting with the ad
    }
  }

  await page.getByRole('link', { name: 'View Product' }).first().click();
  await testInfo.attach('', { body: await page.screenshot(), contentType: 'image/png' });
  await page.getByRole('button', { name: 'Add to cart' }).click();

  // Acceso al carrito (Randy)
  var cartModalO = page.locator('#cartModal');
  await expect(cartModalO).toBeVisible();
  var viewCartO = page.getByRole('link', { name: 'View Cart' });

  await testInfo.attach('', { body: await page.screenshot(), contentType: 'image/png' });
  await viewCartO.click();

  await expect(page).toHaveURL(/view_cart/);
  await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Blue Top' })).toBeVisible();

  await page.locator('.cart_delete a').first().click();
  await expect(page.locator('#empty_cart')).toBeVisible();
  await expect(page.getByText('Cart is empty!')).toBeVisible();
});
