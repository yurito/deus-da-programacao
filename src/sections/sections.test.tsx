import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { CV_PRINT } from '@/ui/contact/constants';
import { renderPortfolio, setupStillPortfolio, wait } from '@/test/renderPortfolio';

setupStillPortfolio();

describe('sections', () => {
  it('prints the CV receipt and links the PDF of the current language', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    const cv = screen.getByRole('link', { name: 'Baixar CV' });
    cv.addEventListener('click', (event) => {
      event.preventDefault();
    });

    expect(cv.getAttribute('href')).toBe('/cv/yuri-farias-cv-pt-BR.pdf');
    await user.click(cv);
    expect(cv.textContent).toBe('Imprimindo o CV');
    await wait(CV_PRINT.stillMs);
    expect(cv.textContent).toBe('CV pronto');
  });

  it('moves between the About tabs with the arrows without leaving the section', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/sobre');
    renderPortfolio();
    const first = screen.getByRole('tab', { name: 'AI-First' });
    first.focus();

    await user.keyboard('{ArrowRight}');

    const skills = screen.getByRole('tab', { name: 'Habilidades' });
    expect(skills.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(skills);
    expect(screen.getByRole('tabpanel').textContent).toContain('Frontend e multiplataforma');
    expect(window.location.hash).toBe('#/sobre');
  });

  it('steps the projects gallery with the arrows', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/projetos');
    renderPortfolio();

    await user.click(screen.getByRole('button', { name: 'Próximo projeto' }));

    const second = screen.getByRole('button', { name: 'Ver projeto 2' });
    expect(second.getAttribute('aria-pressed')).toBe('true');
    expect(window.location.hash).toBe('#/projetos');
  });

  it('opens the detail of the chosen journey stop', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/trajetoria');
    renderPortfolio();
    const stop = screen.getByRole('button', { name: /Welight/ });

    await user.click(stop);

    expect(stop.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { level: 2, name: /Welight/ })).toBeDefined();
  });

  it('switches the case and shows its details', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/cases');
    renderPortfolio();
    const vm = screen.getByRole('button', { name: /Otimização de VMs/ });

    await user.click(vm);

    expect(vm.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { level: 2, name: 'Otimização de VMs' })).toBeDefined();
    expect(screen.getAllByRole('region')[0]?.textContent).toContain('máquina virtual');
  });

  it('copies the e-mail from the contact receipt', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/contato');
    renderPortfolio();

    await user.click(screen.getByRole('button', { name: 'Copiar o e-mail' }));

    expect(await navigator.clipboard.readText()).toBe('yuri@zumbitech.com.br');
    expect(screen.getByRole('button', { name: 'E-mail copiado' })).toBeDefined();
    const whatsapp = screen.getAllByRole('link', { name: 'Chamar no WhatsApp' });
    expect(whatsapp[0]?.getAttribute('href')).toBe(
      'https://wa.me/5582991720446?text=Ol&#xe1;, Yuri lind&#xe3;o!!!!  &#xd83c;&#xdf89;&#xa;&#xa;Aqui &#xe9; da [Nome da Empresa ]. Temos uma &#xf3;tima not&#xed;cia: voc&#xea; foi selecionado(a) para a vaga de [Nome da Vaga] no projeto [Nome do Projeto]!&#xa;&#xa;&#xd83d;&#xdccb; Resumo:&#xa;&#xa;Regime: [CLT/PJ]&#xa;&#xa;Modalidade: [Remoto/H&#xed;brido/Presencial]&#xa;&#xa;Remunera&#xe7;&#xe3;o: R$ [Valor] [por hora/mensal]&#xa;&#xa;Benef&#xed;cios: [Benef&#xed;cio 1], [Benef&#xed;cio 2], [Benef&#xed;cio 3]&#xa;&#xa;&#xd83d;&#xdcc5; In&#xed;cio previsto: [DD/MM/AAAA]&#xa;&#xa;Podemos confirmar seu interesse? Estou disponivel para marcamos um contato. Qualquer d&#xfa;vida, estamos &#xe0; disposi&#xe7;&#xe3;o! &#xd83d;&#xde0a;&#xa;&#xa;Att.,&#xa;[Seu Nome] &#x2014; Time de RH&#xa;[Contato]',
    );
  });
});
