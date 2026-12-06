import { ORCHESTRATOR_CHIPS, SIDE_ORCHESTRATOR_CHIPS } from '@/sections/projects/data';
import type { Chip } from '@/ui/chips/ChipList';

export const JOB_IDS = ['edge', 'welight', 'salesforce', 'clip', 'linx'] as const;

export type JobId = (typeof JOB_IDS)[number];

export type JobAction =
  { readonly kind: 'projects' } | { readonly kind: 'case'; readonly index: number };

export interface JobEntry {
  readonly id: JobId;
  readonly chips: readonly Chip[];
}

export interface FullJobEntry extends JobEntry {
  readonly action?: JobAction;
}

export const FULL_JOBS: readonly FullJobEntry[] = [
  {
    id: 'edge',
    chips: [
      'backend:Python',
      'backend:FastAPI',
      'ia:PySpark',
      'testes:Splunk',
      'frontend:Angular',
      'backend:PostgreSQL',
      'testes:Playwright',
    ],
    action: { kind: 'projects' },
  },
  {
    id: 'welight',
    chips: [
      'frontend:Next.js',
      'frontend:TypeScript',
      'backend:Node.js',
      'backend:GraphQL',
      'backend:MongoDB Atlas',
      'testes:Jest',
      'testes:Cypress',
    ],
  },
  { id: 'salesforce', chips: ORCHESTRATOR_CHIPS, action: { kind: 'case', index: 2 } },
  {
    id: 'clip',
    chips: [
      'frontend:React',
      'frontend:React Native',
      'frontend:Electron',
      'backend:ASP.NET Core',
      'backend:Laravel',
      'cloud:Fastlane',
      'cloud:GitHub Actions',
    ],
  },
  { id: 'linx', chips: ['backend:C#', 'backend:.NET Core', 'backend:SQL Server', 'backend:Redis'] },
];

export const SIDE_JOBS: readonly JobEntry[] = [
  {
    id: 'edge',
    chips: [
      'backend:Python',
      'backend:FastAPI',
      'ia:PySpark',
      'testes:Splunk',
      'backend:PostgreSQL',
      'frontend:Angular',
      'ia:Optuna',
    ],
  },
  {
    id: 'welight',
    chips: [
      'frontend:Next.js',
      'frontend:TypeScript',
      'backend:Node.js',
      'backend:GraphQL',
      'backend:MongoDB Atlas',
      'testes:Jest',
      'testes:Playwright',
      'testes:Cypress',
    ],
  },
  { id: 'salesforce', chips: SIDE_ORCHESTRATOR_CHIPS },
  {
    id: 'clip',
    chips: [
      'frontend:React',
      'frontend:Next.js',
      'frontend:React Native',
      'frontend:Electron',
      'backend:ASP.NET Core',
      'backend:Laravel',
      'testes:Fastlane',
      'testes:Bitrise',
    ],
  },
  { id: 'linx', chips: ['backend:C#', 'backend:.NET', 'backend:SQL Server', 'backend:Redis'] },
];

export const ROLE_SEPARATOR = ' · ';
