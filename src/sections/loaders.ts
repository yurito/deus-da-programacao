import { lazy, type ComponentType } from 'react';

import type { SectionId } from '@/navigation/map';

type LazySection = Exclude<SectionId, 'inicio'>;

interface SectionModule {
  readonly default: ComponentType;
}

const LOADERS: Readonly<Record<LazySection, () => Promise<ComponentType>>> = {
  sobre: async () => (await import('@/sections/about/About')).About,
  projetos: async () => (await import('@/sections/projects/Projects')).Projects,
  trajetoria: async () => (await import('@/sections/journey/Journey')).Journey,
  cases: async () => (await import('@/sections/cases/Cases')).Cases,
  contato: async () => (await import('@/sections/contact/Contact')).Contact,
};

const ready: Partial<Record<LazySection, ComponentType>> = {};

const load = async (id: LazySection) => {
  const component = await LOADERS[id]();
  ready[id] = component;
  return component;
};

const lazySection = (id: LazySection) =>
  lazy(() => {
    const component = ready[id];
    if (!component) return load(id).then((loaded) => ({ default: loaded }));
    const settled: PromiseLike<SectionModule> = {
      then: (resolve) => resolve?.({ default: component }) as never,
    };
    return settled as Promise<SectionModule>;
  });

export const LAZY_SECTIONS: Readonly<Record<LazySection, ComponentType>> = {
  sobre: lazySection('sobre'),
  projetos: lazySection('projetos'),
  trajetoria: lazySection('trajetoria'),
  cases: lazySection('cases'),
  contato: lazySection('contato'),
};

export const preloadSections = () => Promise.all((Object.keys(LOADERS) as LazySection[]).map(load));
