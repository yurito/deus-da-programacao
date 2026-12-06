export const SKILL_LAYERS = [
  {
    id: 'frontend',
    skills: [
      'Next.js',
      'React',
      'Angular',
      'TypeScript',
      'React Native',
      'Electron',
      'Vue.js',
      'Sass',
    ],
  },
  {
    id: 'backend',
    skills: [
      'Node.js',
      'NestJS',
      '.NET Core',
      'FastAPI',
      'Laravel',
      'GraphQL',
      'gRPC',
      'Kafka',
      'Redis',
    ],
  },
  {
    id: 'ia',
    skills: [
      'Claude Code',
      'Codex',
      'Ollama',
      'MCP',
      'RAG',
      'PyTorch',
      'scikit-learn',
      'PySpark',
      'Optuna',
    ],
  },
  {
    id: 'cloud',
    skills: [
      'AWS',
      'Azure',
      'Google Cloud',
      'Oracle Cloud',
      'Terraform',
      'Kubernetes',
      'Vault',
      'OAuth2',
    ],
  },
  {
    id: 'testes',
    skills: [
      'Jest',
      'Playwright',
      'Cypress',
      'pytest',
      'xUnit',
      'SonarQube',
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'Splunk',
    ],
  },
] as const;

export type SkillLayer = (typeof SKILL_LAYERS)[number];

export const CERTIFICATIONS = [
  { provider: 'AWS', name: 'AWS Certified Solutions Architect Professional' },
  { provider: 'Azure', name: 'Microsoft Certified: Azure Solutions Architect Expert' },
  { provider: 'Google Cloud', name: 'Google Cloud Professional Cloud Architect' },
] as const;
