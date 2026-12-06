import type { MessageKey } from '@/i18n/messages';
import type { Chip } from '@/ui/chips/ChipList';

export const PROJECT_IDS = ['sre', 'vms', 'nextgen', 'orchestrator', 'ecosystem'] as const;

export type ProjectId = (typeof PROJECT_IDS)[number];

export type ProjectFooter =
  | { readonly kind: 'case'; readonly index: number }
  | { readonly kind: 'note'; readonly note: MessageKey }
  | { readonly kind: 'github' };

export interface ProjectCard {
  readonly id: ProjectId;
  readonly color: string;
  readonly chips: readonly Chip[];
}

export interface FooterCard extends ProjectCard {
  readonly footer: ProjectFooter;
}

const SRE_CHIPS: readonly Chip[] = [
  'backend:Python',
  'backend:FastAPI',
  'ia:PySpark',
  'testes:Splunk',
  'backend:PostgreSQL',
  'ia:scikit-learn',
  'ia:Optuna',
];

export const ORCHESTRATOR_CHIPS: readonly Chip[] = [
  'backend:Kafka',
  'backend:.NET Core',
  'backend:Node.js',
  'cloud:Lambda',
  'cloud:Durable Functions',
  'cloud:Terraform',
  'cloud:Vault',
];

export const SIDE_ORCHESTRATOR_CHIPS: readonly Chip[] = ORCHESTRATOR_CHIPS.map((chip) =>
  chip === 'cloud:Lambda' ? 'cloud:AWS Lambda' : chip,
);

export const FULL_PROJECTS: readonly FooterCard[] = [
  { id: 'sre', color: 'clara', chips: SRE_CHIPS, footer: { kind: 'case', index: 0 } },
  {
    id: 'vms',
    color: 'ambar',
    chips: [
      'backend:Python',
      'backend:FastAPI',
      'backend:PostgreSQL',
      'cloud:vROPS',
      'cloud:ServiceNow',
    ],
    footer: { kind: 'case', index: 1 },
  },
  {
    id: 'nextgen',
    color: 'marsala',
    chips: [
      'frontend:Angular',
      'frontend:TypeScript',
      'backend:FastAPI',
      'backend:PostgreSQL',
      'testes:pytest',
      'testes:Playwright',
    ],
    footer: { kind: 'note', note: 'projects.notes.nextgen' },
  },
  {
    id: 'orchestrator',
    color: 'egeu',
    chips: ORCHESTRATOR_CHIPS,
    footer: { kind: 'case', index: 2 },
  },
  {
    id: 'ecosystem',
    color: 'dourado',
    chips: [
      'cloud:Docker',
      'backend:Nginx',
      'cloud:Oracle Cloud',
      'cloud:GitHub Actions',
      'ia:MCP',
      'backend:Mattermost',
    ],
    footer: { kind: 'note', note: 'projects.notes.ecosystem' },
  },
];

export const SIDE_PROJECTS: readonly ProjectCard[] = [
  { id: 'sre', color: 'clara', chips: SRE_CHIPS },
  {
    id: 'vms',
    color: 'ambar',
    chips: [
      'backend:Python',
      'backend:FastAPI',
      'backend:PostgreSQL',
      'backend:Crawler',
      'cloud:ServiceNow',
      'cloud:vROPS',
    ],
  },
  {
    id: 'nextgen',
    color: 'egeu',
    chips: [
      'frontend:Angular',
      'frontend:TypeScript',
      'backend:FastAPI',
      'backend:PostgreSQL',
      'backend:SQLAlchemy',
      'backend:Alembic',
      'testes:pytest',
      'testes:Playwright',
    ],
  },
  { id: 'orchestrator', color: 'marsala', chips: SIDE_ORCHESTRATOR_CHIPS },
  {
    id: 'ecosystem',
    color: 'dourado',
    chips: [
      'cloud:Docker',
      'cloud:Nginx',
      'backend:Mattermost',
      'cloud:Oracle Cloud',
      'cloud:GitHub Actions',
      'ia:MCP',
    ],
  },
];

export const PHONE_PROJECTS: readonly FooterCard[] = [
  {
    id: 'sre',
    color: 'clara',
    chips: ['backend:FastAPI', 'ia:PySpark', 'ia:scikit-learn', 'testes:Splunk'],
    footer: { kind: 'case', index: 0 },
  },
  {
    id: 'vms',
    color: 'ambar',
    chips: ['backend:Python', 'backend:FastAPI', 'cloud:PostgreSQL', 'cloud:ServiceNow'],
    footer: { kind: 'case', index: 1 },
  },
  {
    id: 'nextgen',
    color: 'royal',
    chips: ['frontend:Angular', 'backend:FastAPI', 'testes:pytest', 'testes:Playwright'],
    footer: { kind: 'note', note: 'projects.phone.note' },
  },
  {
    id: 'orchestrator',
    color: 'marsala',
    chips: ['backend:Kafka', 'backend:.NET Core', 'cloud:Terraform', 'cloud:Vault'],
    footer: { kind: 'case', index: 2 },
  },
  {
    id: 'ecosystem',
    color: 'dourado',
    chips: ['ia:MCP', 'cloud:Docker', 'cloud:Oracle Cloud', 'testes:GitHub Actions'],
    footer: { kind: 'github' },
  },
];
