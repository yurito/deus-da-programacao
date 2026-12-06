import type { Chip } from '@/ui/chips/ChipList';

export const CASE_IDS = ['sre', 'vm', 'erp'] as const;

export type CaseId = (typeof CASE_IDS)[number];

export const DETAIL_KEYS = ['problem', 'architecture', 'quality', 'result'] as const;

export const PHONE_STEPS = ['problem', 'architecture', 'stack', 'quality', 'result'] as const;

export type PhoneStep = (typeof PHONE_STEPS)[number];

export const LEGEND = [
  { key: 'data', tone: 'egeu' },
  { key: 'ai', tone: 'royal' },
  { key: 'backend', tone: 'esmeralda' },
  { key: 'security', tone: 'marsala' },
  { key: 'delivery', tone: 'ambar' },
] as const;

const SRE_CHIPS: readonly Chip[] = [
  'backend:Python',
  'backend:FastAPI',
  'ia:PySpark',
  'testes:Splunk',
  'backend:PostgreSQL',
  'ia:scikit-learn',
  'ia:Optuna',
];

const ERP_SIDE_CHIPS: readonly Chip[] = [
  'backend:Kafka',
  'backend:.NET Core',
  'backend:Node.js',
  'cloud:AWS Lambda',
  'cloud:Durable Functions',
  'cloud:Terraform',
  'cloud:Vault',
];

export const FULL_CHIPS: Readonly<Record<CaseId, readonly Chip[]>> = {
  sre: SRE_CHIPS,
  vm: [
    'backend:Python',
    'backend:FastAPI',
    'backend:PostgreSQL',
    'cloud:vROPS',
    'cloud:ServiceNow',
  ],
  erp: [
    'backend:Kafka',
    'backend:.NET Core',
    'backend:Node.js',
    'cloud:Lambda',
    'cloud:Durable Functions',
    'cloud:Terraform',
    'cloud:Vault',
  ],
};

export const SIDE_CHIPS: Readonly<Record<CaseId, readonly Chip[]>> = {
  sre: SRE_CHIPS,
  vm: [
    'backend:Python',
    'backend:FastAPI',
    'backend:PostgreSQL',
    'backend:Crawler',
    'cloud:ServiceNow',
    'cloud:vROPS',
  ],
  erp: ERP_SIDE_CHIPS,
};

export const PHONE_CHIPS: Readonly<Record<CaseId, readonly Chip[]>> = {
  sre: [
    'backend:Python',
    'backend:FastAPI',
    'ia:PySpark',
    'testes:Splunk',
    'cloud:PostgreSQL',
    'ia:scikit-learn',
    'ia:Optuna',
    'ia:CatBoost',
    'ia:LightGBM',
    'ia:XGBoost',
  ],
  vm: [
    'backend:Python',
    'backend:FastAPI',
    'cloud:PostgreSQL',
    'cloud:VMware Aria Operations',
    'cloud:ServiceNow',
  ],
  erp: ERP_SIDE_CHIPS,
};
