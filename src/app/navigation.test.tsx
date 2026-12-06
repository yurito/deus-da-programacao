import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { renderPortfolio, settle, setupStillPortfolio } from '@/test/renderPortfolio';

setupStillPortfolio();

describe('navigation', () => {
  it('steps with the arrow keys and moves focus to the new section', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    screen.getByRole('main').focus();

    await user.keyboard('{ArrowRight}');

    expect(window.location.hash).toBe('#/sobre');
    await waitFor(() => {
      expect(document.activeElement?.id).toBe('h-sobre');
    });
    expect(screen.getByText('Seção Sobre')).toBeDefined();
  });

  it('stays put at the edge of the map', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    screen.getByRole('main').focus();

    await user.keyboard('{ArrowRight}');
    await settle();
    await user.keyboard('{ArrowRight}');

    expect(window.location.hash).toBe('#/sobre');
  });

  it('jumps to a section from the menu', async () => {
    const user = userEvent.setup();
    renderPortfolio();

    await user.click(screen.getByRole('link', { name: 'Contato' }));

    expect(window.location.hash).toBe('#/contato');
    expect(
      await screen.findByRole('heading', {
        name: 'Tem um sistema que não pode cair? Bora conversar.',
      }),
    ).toBeDefined();
  });
});
