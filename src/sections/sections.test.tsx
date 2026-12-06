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
});
