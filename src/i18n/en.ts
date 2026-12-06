import type { Messages } from '@/i18n/messages';

export const en: Messages = {
  languages: {
    pt: 'Português',
    en: 'English',
    ptShort: 'PT',
    enShort: 'EN',
  },
  sections: {
    inicio: 'Home',
    sobre: 'About',
    projetos: 'Projects',
    trajetoria: 'Journey',
    cases: 'Cases',
    contato: 'Contact',
  },
  directions: {
    cima: 'up',
    baixo: 'down',
    esquerda: 'to the left',
    direita: 'to the right',
  },
  navigation: {
    portfolio:
      "Yuri Farias's portfolio. Use the arrow keys, the mouse wheel or drag to change sections.",
    menu: 'Portfolio sections',
    map: 'Map',
    mapLabel: 'Portfolio map',
    steps: 'Navigation map: one step at a time',
    home: 'Zumbi Tech, back to Home',
    goTo: 'Go to %{name}',
    goToward: 'Go to %{name} (%{direction})',
    goSide: 'Go to %{name}, %{direction}',
    goUp: 'Up to %{name}',
    noStep: 'No step %{direction}',
    announce: '%{name} section',
    hintPointer: 'Arrow keys, mouse wheel or drag. One step per gesture.',
    hintShort: 'Scroll, drag or use the arrows',
    peekMore: 'Keep dragging',
    peekRelease: 'Release to enter',
  },
  preferences: {
    calm: 'Calm mode',
    light: 'Light theme',
    night: 'Night theme',
    theme: 'Theme',
    language: 'Language',
    settings: 'Settings',
  },
};
