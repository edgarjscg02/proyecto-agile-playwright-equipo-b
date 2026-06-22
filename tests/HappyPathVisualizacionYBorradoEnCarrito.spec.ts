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


  // Capturar pantalla del producto antes de agregar al carrito
  await testInfo.attach('', { body: await page.screenshot(), contentType: 'image/png' });
  await page.getByRole('button', { name: 'Add to cart' }).click();
  // Fin Capturar pantalla del producto antes de agregar al carrito

  await testInfo.attach('', { body: await page.screenshot(), contentType: 'image/png' });
});
