import type { Messages } from '@/i18n/messages';

export const en: Messages = {
  meta: {
    title: 'Yuri Farias · The God of Programming',
    description:
      'The God of Programming, in person. Full-Stack, Cloud and AI since 2010: the kind of system you only notice when it goes down. And it does not.',
    imageAlt:
      "Hi! I'm Yuri Farias, a.k.a. The God of Programming. Senior Full-Stack, Cloud & AI-First Software Engineer.",
    ogLocale: 'en_US',
  },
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
    instagram: 'Yuri Farias on Instagram',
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
  cases: {
    tag: 'Deep dive',
    choose: 'Pick a case',
    diagram: 'Architecture diagram',
    box: '%{title}, %{sub}. Lights up the path to here',
    details: 'Case details',
    open: 'open',
    closed: 'open up',
    labels: {
      problem: 'Problem',
      architecture: 'Architecture',
      stack: 'Stack',
      quality: 'Quality and security',
      result: 'Result',
    },
    legend: {
      data: 'data and infrastructure',
      ai: 'AI and processing',
      backend: 'backend',
      security: 'security and observability',
      delivery: 'delivery',
      hint: 'hover or click a box',
    },
    phone: {
      title: 'From problem to result, no step skipped.',
      choose: 'Pick a case',
      steps: 'Case steps',
      step: 'Step: %{name}',
      stepLabel: 'Step %{name}',
      back: 'Back',
      next: 'Next step',
      nextCase: 'Next case',
      talk: 'Talk to me',
    },
    items: {
      sre: {
        client: 'Global technology client · under NDA',
        title: 'Anomaly detection for SRE',
        tab: 'Anomaly detection',
        full: {
          problem:
            'A 5xx error is rare, comes without warning and almost never shows up in training data. By the time on-call saw it, the user already had.',
          quality:
            'Every technique compared side by side and the study written up as a technical paper. Project under NDA: no client name, no internal system.',
          result: 'On-call now gets the warning before the outage, not after.',
          architecture:
            'HTTP logs become per-second time series (volume, 2xx responses, 4xx errors and the method mix). Balancing techniques compared with CatBoost, LightGBM and XGBoost, tuned with Optuna.',
        },
        side: {
          problem:
            'The 5xx error arrived before the warning, and on-call found out about the outage together with the user.',
          architecture:
            'HTTP logs aggregated into per-second series (volume, 2xx responses, 4xx errors, method mix), balancing for the rare event and gradient boosting tuned with Optuna.',
          quality:
            'The SMOTE family, cluster and neighbor undersampling compared side by side with CatBoost, LightGBM and XGBoost. Study written up as a technical paper.',
          result: 'On-call now gets the warning before the outage, not after.',
          diagram:
            'Anomaly detection diagram: HTTP logs become per-second series, go through balancing and gradient boosting tuned with Optuna, and the warning reaches on-call before the 5xx error',
          note: '5xx errors are rare: the challenge is teaching the model to see what almost never shows up',
        },
        phone: {
          tab: 'Anomalies',
          title: 'Anomaly detection for SRE',
          lead: 'Knowing a web server is about to return 5xx errors before the user notices.',
          body: 'A 5xx error is rare, so the data is heavily imbalanced: the model easily learns to say everything is fine.',
          diagram:
            'Diagram: HTTP logs to Per-second series to Balancing to Gradient boosting to Warning',
          qualityA:
            'Balancing techniques (the SMOTE family, cluster and neighbor undersampling) compared side by side.',
          qualityB: 'CatBoost, LightGBM and XGBoost tuned with Optuna.',
          qualityC: 'Study written up as a technical paper.',
          result: 'On-call now gets the warning before the outage, not after.',
        },
        boxes: {
          web: { title: 'Web servers', sub: 'HTTP logs' },
          splunk: { title: 'Splunk', sub: 'collection' },
          spark: { title: 'PySpark', sub: 'per-second series' },
          bal: { title: 'Balancing', sub: 'SMOTE and undersampling' },
          mod: { title: 'Gradient boosting', sub: 'CatBoost, LightGBM, XGBoost' },
          api: { title: 'FastAPI', sub: '5xx forecast' },
          plantao: { title: 'On-call', sub: 'warned before the outage' },
          pg: { title: 'PostgreSQL', sub: 'persistence' },
          optuna: { title: 'Optuna', sub: 'model tuning' },
        },
        sideBoxes: {
          b0: { title: 'HTTP logs', sub: 'web servers' },
          b1: { title: 'Per-second series', sub: 'volume, 2xx, 4xx, methods' },
          b2: { title: 'Balancing', sub: 'SMOTE and undersampling' },
          b3: { title: 'Gradient boosting', sub: 'CatBoost, LightGBM, XGBoost' },
          b4: { title: 'Warning', sub: 'before the 5xx error' },
          b5: { title: 'Optuna', sub: 'fine tuning' },
          b6: { title: 'On-call', sub: 'warned in advance' },
        },
        phoneBoxes: {
          b0: { title: 'HTTP logs', sub: 'from the web servers' },
          b1: { title: 'Per-second series', sub: 'Splunk and PySpark' },
          b2: { title: 'Balancing', sub: 'SMOTE and friends' },
          b3: { title: 'Gradient boosting', sub: 'tuned with Optuna' },
          b4: { title: 'Warning', sub: 'FastAPI' },
        },
      },
      vm: {
        client: 'Global technology client · under NDA',
        title: 'VM optimization',
        tab: 'VM optimization',
        full: {
          problem:
            'Getting a VM size right meant crossing real usage in vROPS, the server inventory and ServiceNow, each one in its own corner.',
          quality:
            'Nothing changes without a request opened in ServiceNow, and every adjustment is recorded in the request itself.',
          result:
            'Recommendation, approval and execution in the same flow, with the change recorded in ServiceNow.',
          architecture:
            'A crawler for ingestion, a Python backend with FastAPI and PostgreSQL, an engine that crosses usage, inventory and ServiceNow, and a dashboard with reports, recommendations and admin.',
        },
        side: {
          problem:
            'The right size for each virtual machine was scattered across usage metrics, inventory and tickets.',
          architecture:
            'A crawler for ingestion, a Python backend with FastAPI and PostgreSQL, vROPS metrics crossed with the inventory and a ServiceNow integration.',
          quality:
            'Every change becomes a ServiceNow request before it runs, with a dashboard for reports, recommendations and admin.',
          result:
            'Recommendation, approval and execution in the same flow, with the change recorded in ServiceNow.',
          diagram:
            'VM optimization diagram: vROPS metrics and the inventory come in through the crawler into the FastAPI and PostgreSQL platform, which recommends the right size, opens the ServiceNow request and applies the change',
          note: 'dashboard with reports, recommendations and admin',
        },
        phone: {
          tab: 'VMs',
          title: 'VM optimization (rightsizing)',
          lead: 'Giving every virtual machine the right size and applying the change without manual digging.',
          body: 'Usage metrics, inventory and the change flow lived in different places.',
          diagram:
            'Diagram: vROPS to Inventory to Crawler and FastAPI to Recommendation to ServiceNow',
          qualityA: 'Every execution starts from a change request opened in ServiceNow.',
          qualityB: 'Dashboard with reports, recommendations and admin.',
          qualityC: 'Ingestion by crawler, no spreadsheet along the way.',
          result:
            'Recommendation, approval and execution in the same flow, with the change recorded in ServiceNow.',
        },
        boxes: {
          vrops: { title: 'vROPS', sub: 'usage metrics' },
          inv: { title: 'Inventory', sub: 'servers' },
          crawler: { title: 'Crawler', sub: 'ingestion' },
          api: { title: 'FastAPI', sub: 'recommendation' },
          pg: { title: 'PostgreSQL', sub: 'history and records' },
          painel: { title: 'Dashboard', sub: 'reports and approval' },
          snow: { title: 'ServiceNow', sub: 'change request' },
          vm: { title: 'VM change', sub: 'the right size' },
        },
        sideBoxes: {
          b0: { title: 'vROPS', sub: 'usage metrics' },
          b1: { title: 'Inventory', sub: 'servers' },
          b2: { title: 'Crawler', sub: 'ingestion' },
          b3: { title: 'Platform', sub: 'FastAPI and PostgreSQL' },
          b4: { title: 'Recommendation', sub: 'the right size' },
          b5: { title: 'ServiceNow', sub: 'change request' },
          b6: { title: 'Change', sub: 'applied to the VM' },
        },
        phoneBoxes: {
          b0: { title: 'vROPS', sub: 'usage metrics' },
          b1: { title: 'Inventory', sub: 'of servers' },
          b2: { title: 'Crawler and FastAPI', sub: 'ingestion and rules' },
          b3: { title: 'Recommendation', sub: 'dashboard and reports' },
          b4: { title: 'ServiceNow', sub: 'change and execution' },
        },
      },
      erp: {
        client: 'Salesforce · under NDA',
        title: 'Async orchestrator for ERPs',
        tab: 'ERP orchestrator',
        full: {
          problem: 'Synchronous SOAP calls held up the whole queue every time an ERP was slow.',
          quality:
            'Secrets in Vault, PCI-DSS and LGPD standards, Terraform infrastructure with blue/green deploys.',
          result:
            'What used to queue now runs in parallel, and version swaps happen without taking anything down.',
          architecture:
            'Events on Kafka, middlewares in .NET Core and Node.js, serverless functions on AWS Lambda and Azure Durable Functions, with idempotent retries.',
        },
        side: {
          problem: 'Synchronous SOAP calls held up the whole queue every time an ERP was slow.',
          architecture:
            'Events on Kafka, middlewares in .NET Core and Node.js, serverless functions and idempotent retries.',
          quality:
            'Secrets in Vault, PCI-DSS and LGPD standards, Terraform infrastructure with blue/green.',
          result:
            'What used to queue now runs in parallel, and version swaps happen without taking anything down.',
          diagram:
            'Async orchestrator diagram: Salesforce Commerce publishes to Kafka, .NET Core and Node.js middlewares read secrets from Vault and trigger AWS Lambda and Durable Functions, which talk to the ERPs',
          note: 'the order comes in, the queue holds it and nobody waits on anybody',
        },
        phone: {
          tab: 'ERPs',
          title: 'Async orchestrator for global ERPs',
          lead: 'Synchronous SOAP integrations: every slow ERP held up the whole queue.',
          body: 'SAP, Dynamics 365 and NetSuite had to talk without waiting on each other.',
          diagram: 'Diagram: Orders and events to Kafka to Middlewares to Serverless to ERPs',
          qualityA: 'Secrets in Vault.',
          qualityB: 'Terraform infrastructure with blue/green deploys.',
          qualityC: 'Idempotent retries on events.',
          result:
            'What used to queue now runs in parallel, and version swaps happen without taking anything down.',
        },
        boxes: {
          sf: { title: 'Salesforce', sub: 'orders and events' },
          kafka: { title: 'Kafka', sub: 'event queue' },
          mid: { title: 'Middlewares', sub: '.NET Core and Node.js' },
          vault: { title: 'Vault', sub: 'secrets' },
          lambda: { title: 'AWS Lambda', sub: 'serverless' },
          durable: { title: 'Durable Functions', sub: 'Azure' },
          erp: { title: 'ERPs', sub: 'SAP, Dynamics, NetSuite' },
          tf: { title: 'Terraform', sub: 'blue/green' },
        },
        sideBoxes: {
          b0: { title: 'Salesforce Commerce', sub: 'orders and events' },
          b1: { title: 'Kafka', sub: 'event queue' },
          b2: { title: 'Middlewares', sub: '.NET Core and Node.js' },
          b3: { title: 'Vault', sub: 'secrets' },
          b4: { title: 'AWS Lambda', sub: 'serverless' },
          b5: { title: 'Durable Functions', sub: 'orchestration' },
          b6: { title: 'ERPs', sub: 'SAP, Dynamics 365, NetSuite' },
        },
        phoneBoxes: {
          b0: { title: 'Orders and events', sub: 'Salesforce' },
          b1: { title: 'Kafka', sub: 'event queue' },
          b2: { title: 'Middlewares', sub: '.NET Core and Node.js' },
          b3: { title: 'Serverless', sub: 'Lambda and Durable Functions' },
          b4: { title: 'ERPs', sub: 'SAP, Dynamics 365, NetSuite' },
        },
      },
    },
  },
  contact: {
    brand: 'Zumbi Tech',
    titleFirst: "Let's",
    titleSecond: 'build?',
    lede: 'A new project, a team that needs a hand or just a good talk about architecture: the inbox is open, and the reply comes in Portuguese or English.',
    email: 'Send an e-mail',
    whatsapp: 'Message on WhatsApp',
    whatsappMessage:
      "Hi, Yuri!  (o/)\n\nThis is from [Company Name]. We have great news: you were selected for the [Job Title] role on the [Project Name] project!\n\n[=] Summary:\n\nEmployment type: [CLT/PJ]\n\nModality: [Remote/Hybrid/On-site]\n\nCompensation: R$ [Amount] [per hour/monthly]\n\nBenefits: [Benefit 1], [Benefit 2], [Benefit 3]\n\n[x] Expected start: [MM/DD/YYYY]\n\nCan we confirm your interest? I'm available to schedule a call. Any questions, we're at your disposal! (Y)\n\nBest,\n[Your Name] — HR Team\n[Contact]",
    receipt: 'Contact receipt',
    role: 'Yuri Farias · Senior Full-Stack, Cloud & AI-First',
    total: 'Ready for the next deploy',
    colophon: 'Engineered by Yuri Farias (Zumbi Tech) · React + strict TypeScript + SCSS Modules',
    copy: 'Copy the e-mail',
    copied: 'E-mail copied',
    openGithub: "Open Yuri Farias's GitHub",
    openLinkedin: "Open Yuri Farias's LinkedIn",
    openInstagram: "Open Yuri Farias's Instagram",
    rows: {
      email: 'E-mail',
      whatsapp: 'WhatsApp',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      instagram: 'Instagram',
      base: 'Based in',
      languages: 'Languages',
    },
    values: {
      base: 'Maceió, Brazil · remote',
      languages: 'Portuguese and English',
    },
    side: {
      tag: 'Receipt',
      title: 'Got a system that cannot go down?',
      highlight: "Let's talk.",
      lede: 'I reply by e-mail, GitHub or LinkedIn. The CV prints on the spot, just ask.',
      receipt: 'Zumbi Tech · contact receipt',
      name: 'Yuri Farias',
      paid: 'Paid in coffee · no change',
    },
    phone: {
      receipt: 'Zumbi Tech · contact',
    },
  },
};
