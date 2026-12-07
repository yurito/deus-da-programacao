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
      'https://wa.me/5582991720446?text=Ol%C3%A1%2C%20Yuri%20lind%C3%A3o!!!!%20%20%F0%9F%8E%89%0A%0AAqui%20%C3%A9%20da%20%5BNome%20da%20Empresa%20%5D.%20Temos%20uma%20%C3%B3tima%20not%C3%ADcia%3A%20voc%C3%AA%20foi%20selecionado(a)%20para%20a%20vaga%20de%20%5BNome%20da%20Vaga%5D%20no%20projeto%20%5BNome%20do%20Projeto%5D!%0A%0A%F0%9F%93%8B%20Resumo%3A%0A%0ARegime%3A%20%5BCLT%2FPJ%5D%0A%0AModalidade%3A%20%5BRemoto%2FH%C3%ADbrido%2FPresencial%5D%0A%0ARemunera%C3%A7%C3%A3o%3A%20R%24%20%5BValor%5D%20%5Bpor%20hora%2Fmensal%5D%0A%0ABenef%C3%ADcios%3A%20%5BBenef%C3%ADcio%201%5D%2C%20%5BBenef%C3%ADcio%202%5D%2C%20%5BBenef%C3%ADcio%203%5D%0A%0A%F0%9F%93%85%20In%C3%ADcio%20previsto%3A%20%5BDD%2FMM%2FAAAA%5D%0A%0APodemos%20confirmar%20seu%20interesse%3F%20Estou%20disponivel%20para%20marcamos%20um%20contato.%20Qualquer%20d%C3%BAvida%2C%20estamos%20%C3%A0%20disposi%C3%A7%C3%A3o!%20%F0%9F%98%8A%0A%0AAtt.%2C%0A%5BSeu%20Nome%5D%20%E2%80%94%20Time%20de%20RH%0A%5BContato%5D',
    );
  });
});
