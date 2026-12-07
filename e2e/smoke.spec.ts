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
    'https://wa.me/5582991720446?text=Ol%C3%A1%2C%20Yuri%20lind%C3%A3o!!!!%20%20%F0%9F%8E%89%0A%0AAqui%20%C3%A9%20da%20%5BNome%20da%20Empresa%20%5D.%20Temos%20uma%20%C3%B3tima%20not%C3%ADcia%3A%20voc%C3%AA%20foi%20selecionado(a)%20para%20a%20vaga%20de%20%5BNome%20da%20Vaga%5D%20no%20projeto%20%5BNome%20do%20Projeto%5D!%0A%0A%F0%9F%93%8B%20Resumo%3A%0A%0ARegime%3A%20%5BCLT%2FPJ%5D%0A%0AModalidade%3A%20%5BRemoto%2FH%C3%ADbrido%2FPresencial%5D%0A%0ARemunera%C3%A7%C3%A3o%3A%20R%24%20%5BValor%5D%20%5Bpor%20hora%2Fmensal%5D%0A%0ABenef%C3%ADcios%3A%20%5BBenef%C3%ADcio%201%5D%2C%20%5BBenef%C3%ADcio%202%5D%2C%20%5BBenef%C3%ADcio%203%5D%0A%0A%F0%9F%93%85%20In%C3%ADcio%20previsto%3A%20%5BDD%2FMM%2FAAAA%5D%0A%0APodemos%20confirmar%20seu%20interesse%3F%20Estou%20disponivel%20para%20marcamos%20um%20contato.%20Qualquer%20d%C3%BAvida%2C%20estamos%20%C3%A0%20disposi%C3%A7%C3%A3o!%20%F0%9F%98%8A%0A%0AAtt.%2C%0A%5BSeu%20Nome%5D%20%E2%80%94%20Time%20de%20RH%0A%5BContato%5D',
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
