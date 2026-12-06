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
    goDown: 'Down to %{name}',
    noStep: 'No step %{direction}',
    announce: '%{name} section',
    hintPointer: 'Arrow keys, mouse wheel or drag. One step per gesture.',
    hintShort: 'Scroll, drag or use the arrows',
    peekMore: 'Keep dragging',
    peekRelease: 'Release to enter',
  },
  preferences: {
    light: 'Light theme',
    night: 'Night theme',
    theme: 'Theme',
    language: 'Language',
    settings: 'Settings',
  },
  home: {
    role: 'Senior Full-Stack, Cloud & AI-First Software Engineer',
    roleFirst: 'Senior Full-Stack, Cloud &',
    roleSecond: 'AI-First Software Engineer',
    greeting: 'Hi! I am',
    name: 'Yuri Farias,',
    aka: 'a.k.a.',
    nicknameStart: 'Deus da',
    nicknameEnd: 'Programação',
    nickname: 'Deus da Programação.',
    period: '.',
    tagline:
      'Since 2010, writing the kind of system you only notice when it goes down. And it does not go down.',
    signature: 'Building Tomorrow with the Strength of Yesterday.',
    here: 'You are here',
    brand: 'Yurito',
    bust: 'Afrofuturist bust in Marsala line art, wearing circuit glasses, in front of the Golden halo',
  },
  cv: {
    idle: 'Download CV',
    printing: 'Printing the CV',
    ready: 'CV ready',
  },
  links: {
    github: 'Yuri Farias on GitHub',
    linkedin: 'Yuri Farias on LinkedIn',
    email: 'Send an e-mail to %{email}',
  },
  about: {
    title: 'From Maceió to teams all over the world, in Portuguese and English.',
    lede: 'I work remotely with people across many time zones. I started in networking at SENAI in Porto Alegre, finishing the technical course in 2010, and earned a bachelor’s degree in Systems Analysis and Development from UNIP.',
    path: 'Since then I have worked in retail, telecom, fintech and global engineering. Zumbi Tech is my seal: solid engineering, human purpose and Black leadership in the digital future.',
    certifications: 'Certifications',
    aiOverline: 'AI-First engineering',
    aiTitle: 'A good agent is an agent with context.',
    aiBody:
      'Claude Code and Codex side by side with Qwen models running on Ollama. CLAUDE.md and AGENTS.md with each repository’s rules, MCP servers to inspect schema, logs and API contracts safely, and RAG over internal documentation. Sensitive data never leaves the machine, and the LGPD is grateful.',
    skills: 'Skills by layer',
    layers: {
      frontend: 'Frontend and cross-platform',
      backend: 'Backend and distributed systems',
      ia: 'AI-First and data',
      cloud: 'Cloud, IaC and security',
      testes: 'Testing and observability',
    },
    side: {
      tag: 'Editorial',
      titleStart: 'Maceió on the address,',
      titleMark: 'the whole world',
      titleEnd: 'on the calendar.',
      lede: 'I work remotely with teams from many countries, in Portuguese and fluent English. I started in networking, in the SENAI technical course in Porto Alegre, finished in 2010, and graduated in Systems Analysis and Development from UNIP.',
      path: 'Since then I have worked in retail, telecom, fintech and global engineering, always where the system cannot stop. Zumbi Tech is my seal: solid engineering, human purpose and Black leadership in the digital future.',
      context: 'Context',
      tabs: 'More about Yuri',
      tabAi: 'AI-First',
      tabSkills: 'Skills',
      tabCertifications: 'Certifications',
      aiTitle: 'AI-First engineering',
      aiLead: 'Claude Code and Codex side by side with Qwen models running locally on Ollama.',
      aiRules: 'CLAUDE.md and AGENTS.md with each repository’s rules',
      aiMcp: 'MCP servers to inspect schema, logs and API contracts safely',
      aiRag: 'RAG over internal documentation',
      aiPrivacy: 'Sensitive data never leaves the machine, and the LGPD is grateful',
      certificationsTitle: 'Three clouds, three proofs',
    },
    phone: {
      titleStart: 'Based in Maceió,',
      titleMark: 'working with the world.',
      body: 'Remote work, in Portuguese and fluent English. I started in networking at SENAI in Porto Alegre, finishing the technical course in 2010, and graduated in Systems Analysis and Development from UNIP. Since then: retail, telecom, fintech and global engineering.',
      tabs: 'About details',
      tabCertifications: 'Certifications',
      tabAi: 'AI-First',
      tabSeal: 'Seal',
      aiBody:
        'Claude Code and Codex side by side with Qwen models running locally on Ollama. Every repository has CLAUDE.md and AGENTS.md with the house rules, MCP servers inspect schema, logs and API contracts safely, and RAG reads the internal documentation.',
      aiPillar: 'Sensitive data never leaves the machine',
      seal: 'Zumbi Tech is my seal: solid engineering, human purpose and Black leadership in the digital future.',
      sealLogo: 'Zumbi Tech',
      back: 'Back to %{name}, %{direction}',
    },
  },
  projects: {
    intro:
      'Three fronts for a global technology client, under NDA, plus the Salesforce orchestrator and my own ecosystem.',
    carousel: 'carousel',
    slide: 'slide',
    previous: 'Previous project',
    next: 'Next project',
    dot: 'Project %{index}: %{name}',
    slideLabel: '%{index} of %{total}: %{name}',
    readCase: 'Read the case',
    items: {
      sre: {
        client: 'Global technology client · under NDA',
        title: 'Anomaly detection for SRE',
        body: 'Predict when a web server is about to start returning 5xx errors before users notice. HTTP logs become per-second series, and the rare error, which throws everything off balance, was handled with the SMOTE family, undersampling and gradient boosting tuned with Optuna.',
      },
      vms: {
        client: 'Global technology client · under NDA',
        title: 'VM optimization',
        body: 'Crosses real usage from VMware Aria Operations with the server inventory and ServiceNow to recommend the right size for each virtual machine, open the change request and apply the adjustment.',
      },
      nextgen: {
        client: 'Global technology client · under NDA',
        title: 'NextGen corporate platform',
        body: 'An application rebuilt from scratch, in layers: Angular and TypeScript on the front, FastAPI on the back, PostgreSQL with SQLAlchemy and Alembic, tests with pytest and Playwright, and a guide for the team taking over.',
      },
      orchestrator: {
        client: 'Salesforce · under NDA',
        title: 'Async orchestrator for global ERPs',
        body: 'SOAP integrations that jammed the queue replaced by parallel events, talking to SAP, Dynamics 365 and NetSuite.',
      },
      ecosystem: {
        client: 'Personal',
        title: 'Zumbitech and AmorA ecosystem',
        body: 'AI-First in production: CLAUDE.md and AGENTS.md in every repository, MCP servers, a customized Mattermost and Docker microservices behind Nginx, with automated E2E.',
      },
    },
    notes: {
      nextgen: 'No open case for this one',
      ecosystem: 'This portfolio runs on it',
    },
    side: {
      tag: 'Gallery',
      intro:
        'Three fronts for a global technology client, under NDA (the name stays with me), plus one from Salesforce and one of my own.',
      gallery: 'Project gallery',
      dot: 'Show project %{index}',
      slideLabel: 'Project %{index} of %{total}',
      items: {
        sre: {
          client: 'Global technology client · under NDA',
          title: 'Anomaly detection for SRE',
          body: 'Predict when a web server is about to start returning 5xx errors before users notice. HTTP logs become per-second series and, since the error is rare, the study compared balancing techniques with gradient boosting models tuned in Optuna. It became a technical paper.',
        },
        vms: {
          client: 'Global technology client · under NDA',
          title: 'VM optimization',
          body: 'Crosses VMware Aria Operations (vROPS) metrics with the server inventory and ServiceNow to recommend the right size for each virtual machine, open the change request and apply the adjustment.',
        },
        nextgen: {
          client: 'Global technology client · under NDA',
          title: 'NextGen corporate platform',
          body: 'Rebuilt from scratch: Angular and TypeScript up front, FastAPI behind, PostgreSQL with SQLAlchemy and Alembic migrations. Layered architecture, tests with pytest and Playwright and a guide for the team taking over.',
        },
        orchestrator: {
          client: 'Salesforce · under NDA',
          title: 'Async orchestrator for global ERPs',
          body: 'SOAP integrations that jammed the queue became parallel events talking to SAP, Dynamics 365 and NetSuite. Version swaps happen without taking anything down.',
        },
        ecosystem: {
          client: 'Personal · AI-First in production',
          title: 'Zumbitech and AmorA ecosystem',
          body: 'AI-First in real production: CLAUDE.md and AGENTS.md in every repository, MCP servers, a customized Mattermost and Docker microservices behind Nginx, with automated E2E.',
        },
      },
    },
    phone: {
      title: 'What is out there running.',
      intro:
        'Global technology client, Salesforce and a project of my own. Swipe the cards sideways.',
      count: '%{index} of %{total}',
      note: 'Closed code, open conversation.',
      github: 'See on GitHub',
      items: {
        sre: {
          client: 'Global client · under NDA',
          title: 'Anomaly detection for SRE',
          body: 'Predict when a web server is about to start returning 5xx errors before users notice. HTTP logs become per-second time series and, since the error is rare, I compared balancing techniques with gradient boosting tuned in Optuna. It became a technical paper.',
        },
        vms: {
          client: 'Global client · under NDA',
          title: 'VM optimization',
          body: 'Virtual machine rightsizing: crosses VMware Aria Operations metrics with the server inventory and ServiceNow, recommends the right size, opens the change request and applies the adjustment.',
        },
        nextgen: {
          client: 'Global client · under NDA',
          title: 'NextGen corporate platform',
          body: 'Rebuilt from scratch: Angular and TypeScript on the front, FastAPI on the back, PostgreSQL with SQLAlchemy and Alembic, layered architecture, pytest and Playwright, and a development guide for the team taking over.',
        },
        orchestrator: {
          client: 'Salesforce · under NDA',
          title: 'Async orchestrator for ERPs',
          body: 'SOAP integrations that jammed the queue replaced by parallel events talking to SAP, Dynamics 365 and NetSuite. Infrastructure in Terraform and secrets kept in Vault.',
        },
        ecosystem: {
          client: 'Personal · AI-First in production',
          title: 'Zumbitech and AmorA ecosystem',
          body: 'CLAUDE.md and AGENTS.md in every repository, MCP servers, a customized Mattermost and Docker microservices behind Nginx, on Oracle Cloud, with automated E2E on GitHub Actions.',
        },
      },
    },
  },
  journey: {
    intro:
      'In production since 2010: retail, multiplatform, global engineering and, now, AI applied to operations. Pick a stop to see the details.',
    tag: 'Timeline',
    toProjects: 'See in Projects',
    periods: {
      edge: 'May 2024 to Oct 2026',
      welight: 'Dec 2023 to May 2024',
      salesforce: 'Sep 2021 to Oct 2023',
      clip: 'May 2018 to Sep 2021',
      linx: 'May 2015 to Apr 2018',
    },
    jobs: {
      edge: {
        company: 'EDGE',
        roles:
          'Principal Software Engineer · Tech Lead · Solutions Architect and Designer · Senior Developer',
        body: 'Work for a global technology client, under NDA, on three fronts: SRE with anomaly detection, VM optimization and the modernization of a corporate platform. Each one has its own card in Projects.',
      },
      welight: {
        company: 'Welight',
        roles: 'Senior Full Stack Developer',
        body: 'Next.js, TypeScript and Node.js with REST and GraphQL over PostgreSQL and MongoDB Atlas. TDD taken seriously with Jest, Playwright and Cypress, and mentoring the team along the way.',
      },
      salesforce: {
        company: 'Salesforce, via Atonit',
        roles: 'MTS · Full Stack Cloud Architect',
        body: 'I joined Atonit as Tech Lead and Cloud Architect and moved on to Salesforce global engineering after the acquisition. Event-driven integrations with SAP, Dynamics 365 and NetSuite, Terraform with blue/green deploys and secrets in Vault.',
      },
      clip: {
        company: 'Clip',
        roles: 'Senior Full Stack and Multiplatform Engineer',
        body: 'Web, mobile, desktop and Android TV, from zero to production. React, Next.js, React Native, Electron, ASP.NET Core and Laravel, with automated releases on Fastlane, Bitrise and GitHub Actions. Multiplatform in the literal sense.',
      },
      linx: {
        company: 'Linx S.A.',
        roles: '.NET Developer, Backend and Cloud',
        body: 'Retail APIs in C# and .NET, SQL Server and Redis, query tuning and the move to the cloud. That is where I learned to read an execution plan like a music score.',
      },
    },
    side: {
      jobs: {
        edge: {
          company: 'EDGE',
          roles:
            'Principal Software Engineer · Tech Lead · Solutions Architect and Designer · Senior Developer',
          body: 'Work for a global technology client, under NDA, on three fronts: SRE with anomaly detection, VM optimization and the modernization of a corporate platform. The details are in Projects.',
        },
        welight: {
          company: 'Welight',
          roles: 'Senior Full Stack Developer',
          body: 'Next.js, TypeScript and Node.js with REST and GraphQL, PostgreSQL and MongoDB Atlas. TDD taken seriously with Jest, Playwright and Cypress, and mentoring so the team levels up together.',
        },
        salesforce: {
          company: 'Salesforce · via Atonit',
          roles: 'MTS · Full Stack Cloud Architect',
          body: 'I joined Atonit as Tech Lead and Cloud Architect and moved on to Salesforce global engineering after the acquisition. Event-driven integrations with SAP, Dynamics 365 and NetSuite, and blue/green deploys with Terraform: nobody noticed the swap, which was exactly the point.',
        },
        clip: {
          company: 'Clip',
          roles: 'Senior Full Stack and Multiplatform Engineer',
          body: 'Web, mobile, desktop and Android TV from zero to production, with React, Next.js, React Native, Electron, ASP.NET Core and Laravel. Automated releases with Fastlane, Bitrise and GitHub Actions. Multiplatform in the literal sense.',
        },
        linx: {
          company: 'Linx S.A.',
          roles: '.NET Developer · Backend and Cloud',
          body: 'Retail APIs in C# and .NET, SQL Server and Redis, query tuning and the move to the cloud. That is where I learned to read an execution plan like a music score.',
        },
      },
    },
    phone: {
      title: 'From Linx to EDGE, without taking production down.',
      jobs: {
        edge: {
          company: 'EDGE',
          roles: 'Principal Software Engineer and Tech Lead',
          body: 'Principal Software Engineer, Tech Lead, solutions architect and senior dev for a global technology client, under NDA. Three fronts: SRE with anomaly detection, VM optimization and the modernization of a corporate platform.',
        },
        welight: {
          company: 'Welight',
          roles: 'Senior Full Stack Developer',
          body: 'Next.js, TypeScript and Node.js, REST and GraphQL, PostgreSQL and MongoDB Atlas. TDD with Jest, Playwright and Cypress, and team mentoring.',
        },
        salesforce: {
          company: 'Salesforce via Atonit',
          roles: 'MTS · Full Stack Cloud Architect',
          body: 'I joined Atonit as Tech Lead and Cloud Architect and moved on to Salesforce global engineering after the acquisition. Event-driven integrations with SAP, Dynamics 365 and NetSuite, Terraform and blue/green deploys.',
        },
        clip: {
          company: 'Clip',
          roles: 'Senior Full Stack and Multiplatform',
          body: 'Web, mobile, desktop and Android TV from zero to production: React, Next.js, React Native, Electron, ASP.NET Core and Laravel, with automated releases on Fastlane, Bitrise and GitHub Actions.',
        },
        linx: {
          company: 'Linx S.A.',
          roles: '.NET Developer · Backend and Cloud',
          body: 'Retail APIs in C# and .NET, SQL Server and Redis, query tuning and the move to the cloud.',
        },
      },
    },
  },
};
