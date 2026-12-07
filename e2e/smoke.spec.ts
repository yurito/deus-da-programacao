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
    'https://wa.me/5582991720446?text=Ol&#xe1;, Yuri lind&#xe3;o!!!!  &#xd83c;&#xdf89;&#xa;&#xa;Aqui &#xe9; da [Nome da Empresa ]. Temos uma &#xf3;tima not&#xed;cia: voc&#xea; foi selecionado(a) para a vaga de [Nome da Vaga] no projeto [Nome do Projeto]!&#xa;&#xa;&#xd83d;&#xdccb; Resumo:&#xa;&#xa;Regime: [CLT/PJ]&#xa;&#xa;Modalidade: [Remoto/H&#xed;brido/Presencial]&#xa;&#xa;Remunera&#xe7;&#xe3;o: R$ [Valor] [por hora/mensal]&#xa;&#xa;Benef&#xed;cios: [Benef&#xed;cio 1], [Benef&#xed;cio 2], [Benef&#xed;cio 3]&#xa;&#xa;&#xd83d;&#xdcc5; In&#xed;cio previsto: [DD/MM/AAAA]&#xa;&#xa;Podemos confirmar seu interesse? Estou disponivel para marcamos um contato. Qualquer d&#xfa;vida, estamos &#xe0; disposi&#xe7;&#xe3;o! &#xd83d;&#xde0a;&#xa;&#xa;Att.,&#xa;[Seu Nome] &#x2014; Time de RH&#xa;[Contato]',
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
