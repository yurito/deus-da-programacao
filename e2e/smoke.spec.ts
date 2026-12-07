import { expect, test } from '@playwright/test';

test('opens the portfolio in Portuguese and walks down to Contact', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('yurito:locale', 'pt-BR');
  });
  await page.goto('/');

  await expect(page).toHaveTitle('Yuri Farias · Deus da Programação');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /^https:\/\/yurito\.pro\/og\/og-pt-BR\.[a-f0-9]{8}\.jpg$/,
  );
  await expect(page.locator('#h-inicio')).toBeVisible();

  await page.goto('/#/contato');
  await expect(page.locator('#h-contato')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Chamar no WhatsApp' }).first()).toHaveAttribute(
    'href',
    'https://wa.me/5582991720446',
  );
});

test('keeps the English page even when Portuguese was chosen before', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('yurito:locale', 'pt-BR');
  });
  await page.goto('/en/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /^https:\/\/yurito\.pro\/og\/og-en\.[a-f0-9]{8}\.jpg$/,
  );
  await expect(page.locator('#h-inicio')).toBeVisible();
});
