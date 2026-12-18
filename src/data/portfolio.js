import { github, linkedin, email, product } from './profile.js';

export const capabilities = [
  {
    title: 'AI Systems & Local LLMs',
    tags: ['TuxNest', 'Ollama', 'Remote GPU via SSH', 'RAG Pipelines'],
  },
  {
    title: 'Full-Stack Engineering',
    tags: ['React & TypeScript', 'FastAPI', 'Astro', 'Cloud Deployment'],
  },
  {
    title: 'Applied ML & PyTorch',
    tags: ['Neural Networks', 'Forecasting', 'Classification', 'Benchmarking'],
  },
  {
    title: 'Security & Automation',
    tags: ['Application Security', 'Network Tooling', 'NmapAnalyzer', 'ReconX'],
  },
];

export const highlights = [
  {
    id: 'tuxnest',
    eyebrow: 'Founder · Lead Developer',
    title: 'TuxNest',
    subtitle: 'Hybrid AI Coding Agent',
    quote:
      'I built India’s first plug and play hybrid AI agent with remote GPU—letting developers switch cleanly between local Ollama and SSH remote compute in VS Code and Desktop.',
    href: '/tuxnest/',
    badgeText: 'TN',
    image: '/images/tuxnest.webp',
  },
  {
    id: 'clinchworks',
    eyebrow: 'April 2026 – Present',
    title: 'ClinchWorks',
    subtitle: 'AI Systems & Full-Stack Engineer',
    quote:
      'Building interfaces, backend APIs, authentication, databases, AI integrations, and cloud deployments across ClinchWorks, VoiceOMagic, and Samartha Gamana Infra.',
    href: '/about/',
    badgeText: 'CW',
    image: '/images/profile/portrait.webp',
  },
  {
    id: 'ambassador',
    eyebrow: 'Campus Leadership',
    title: 'Google & Red Hat',
    subtitle: 'Top 46 of 4,000+ GSAs',
    quote:
      'Organized campus workshops around Google technologies as a Google Student Ambassador (May–July 2026) and serve as a Red Hat Student Ambassador alongside Linux & Python studies.',
    href: '/journey/#second-year',
    badgeText: 'SA',
    image: '/logos/certifications/redhat-getting-started-linux.png',
  },
  {
    id: 'credentials',
    eyebrow: 'Verified Credentials',
    title: '18+ Certifications',
    subtitle: 'Copilot · Cisco · SQL · ISC2',
    quote:
      'GitHub Copilot Certified, Gemini Certified University Student, all three HackerRank SQL credentials, Cisco Ethical Hacker, IBM Cybersecurity, and Top 7% TryHackMe learner.',
    href: '/certifications/',
    badgeText: 'CR',
    image: '/logos/copilot.png',
  },
];

export const featuredSlugs = ['tuxnest', 'gncore', '3d-ulpin', 'paper-orchestra'];

export const projects = [
  {
    slug: 'tuxnest',
    name: 'TuxNest',
    shortSubtitle: 'Hybrid AI Coding Agent · VS Code & Desktop',
    category: 'AI developer tools',
    badge: 'Created & actively developed · Local-first AI',
    type: 'active',
    year: '2026',
    stack: 'VS Code · Ollama · SSH',
    href: '/work/tuxnest/',
    liveUrl: product,
    repoUrl: github + '/tuxnest',
    secondaryUrl: '/tuxnest/',
    secondaryLabel: 'Product overview',
    theme: 'tuxnest',
    summary:
      'A local-first AI engineering environment for VS Code and Windows Desktop, created, owned and developed by Paladugu Ganesh Naidu. Ask, Plan and Agent modes connect repository context, reviewed edits, approved commands, local Ollama and user-managed remote GPU inference.',
    overview:
      'TuxNest gives developers one consistent review workflow whether inference runs on a laptop GPU via Ollama or on a remote GPU server over SSH. Every suggested change stays inspectable before touching disk or terminal execution.',
    sections: [
      {
        heading: 'Built for Developer Control',
        body: 'Instead of opaque background edits, TuxNest separates Ask (repository exploration), Plan (scoped change design and verification criteria), and Agent (explicitly approved file edits and shell commands) into one predictable loop.',
      },
      {
        heading: 'Hybrid Local & Remote GPU Compute',
        body: 'Switching between local Ollama models and SSH-connected remote GPU servers keeps the exact same editor workflow intact. A standalone Windows Desktop candidate extends the workspace beyond the IDE, alongside a planned guided SSH onboarding flow.',
      },
    ],
  },
  {
    slug: 'gncore',
    name: 'GNCore',
    shortSubtitle: 'Python AI Workflow Package · PyPI',
    category: 'Python package',
    badge: 'Published · Developer tooling',
    type: 'built',
    year: '2026',
    stack: 'Python · AI workflows',
    href: '/work/gncore/',
    liveUrl: 'https://pypi.org/project/gncore/',
    repoUrl: github + '/gncoresite',
    theme: 'gncore',
    summary:
      'A Markdown-driven AI workflow framework published on PyPI for reusing structured AI workflows across software, machine learning and systems engineering projects.',
    overview:
      'Released on PyPI in August 2026, GNCore turns repeatable AI engineering routines into portable, versioned Markdown workflow definitions that stay legible inside any repository.',
    sections: [
      {
        heading: 'Reusable Markdown Workflows',
        body: 'Rather than duplicating prompt glue and ad-hoc scripts across repositories, GNCore packages common project patterns so teams and solo engineers can invoke consistent AI-assisted workflows from Python.',
      },
      {
        heading: 'From Early Prototypes to Systems Focus',
        body: 'Successive releases on PyPI expanded GNCore from lightweight templates into a modular foundation spanning machine learning experiments and systems engineering tasks.',
      },
    ],
  },
  {
    slug: '3d-ulpin',
    name: '3D ULPIN Mapping System',
    shortSubtitle: 'Geospatial Cadastre & LiDAR Research',
    category: 'Geospatial research',
    badge: 'Research · 3D cadastre',
    type: 'research',
    year: '2026',
    stack: '3D · GIS · AI',
    href: '/work/3d-ulpin/',
    liveUrl: '/sihresearch/',
    repoUrl: github + '/3dulpin',
    secondaryUrl: '/research/',
    secondaryLabel: 'Research summary',
    theme: 'ulpin',
    summary:
      'Research and prototype direction for a backward-compatible volumetric extension of India’s ULPIN framework combining GIS, LiDAR, AI reconstruction and open spatial standards.',
    overview:
      'Developed with our NCET research team under Dr. Bhargava R, the 3D ULPIN Mapping System keeps India’s 14-character ground parcel identifier (ULPIN) intact while attaching hierarchical Volumetric Property Reference IDs (VPRIDs) for multi-floor apartments, underground utilities, and air-rights.',
    sections: [
      {
        heading: 'Multi-Modal Fusion with Surveyor Validation',
        body: 'Drone imagery, LiDAR point clouds, CAD/BIM plans, and GNSS/CORS references flow through an asynchronous FastAPI + Celery/Redis pipeline to extract footprints, roof elevations, and watertight 3D solids—followed by mandatory licensed surveyor sign-off before PostGIS registration.',
      },
      {
        heading: 'Open Standards Architecture',
        body: 'Designed around ISO 19152 (LADM), OGC CityGML 3.0, and OGC 3D Tiles streaming in CesiumJS, with PostGIS 3D extents and object storage for large point-cloud assets.',
      },
    ],
  },
  {
    slug: 'paper-orchestra',
    name: 'PaperOrchestra',
    shortSubtitle: 'Multi-Agent LaTeX Research Framework',
    category: 'Research writing',
    badge: 'Research writing',
    type: 'research',
    year: '2026',
    stack: 'Python · LaTeX',
    href: '/work/paper-orchestra/',
    liveUrl: github + '/paper-orchestra',
    repoUrl: github + '/paper-orchestra',
    theme: 'paper',
    summary:
      'A multi-agent framework for turning research notes and experimental logs into structured LaTeX manuscripts.',
    overview:
      'PaperOrchestra bridges raw engineering logs, architecture diagrams, and experimental observations with publication-ready LaTeX structure through specialized drafting and verification stages.',
    sections: [
      {
        heading: 'Structured Note-to-Manuscript Pipeline',
        body: 'By separating outline planning, technical prose drafting, citation checks, and LaTeX formatting into explicit agent passes, researchers keep full control over technical claims without fighting boilerplate markup.',
      },
      {
        heading: 'Reproducible Technical Documentation',
        body: 'Built in Python to keep inputs, logs, and generated manuscript sections version-controlled alongside code and experiments.',
      },
    ],
  },
  {
    slug: 'lumidesk-ai',
    name: 'LumiDesk AI',
    shortSubtitle: 'Visual Learning & PDF Report Studio',
    category: 'Education',
    badge: 'Education',
    type: 'built',
    year: '2026',
    stack: 'Python · AI',
    href: '/work/lumidesk-ai/',
    liveUrl: github + '/lumidesk-ai',
    repoUrl: github + '/lumidesk-ai',
    theme: 'lumidesk',
    summary: 'A visual learning assistant and a PDF report studio for students.',
    overview:
      'Launched in November 2026, LumiDesk AI pairs visual concept explanations and interactive knowledge checks with an integrated PDF report studio built for engineering students.',
    sections: [
      {
        heading: 'Visual Explanations Meets Structured Output',
        body: 'Students can break down dense technical topics visually, verify understanding with targeted checks, and compile structured academic reports without switching tools.',
      },
    ],
  },
  {
    slug: 'learnapi',
    name: 'LearnAPI',
    shortSubtitle: 'React, TypeScript & FastAPI Starter',
    category: 'Web applications',
    badge: 'Web applications',
    type: 'built',
    year: '2026',
    stack: 'React · TypeScript',
    href: '/work/learnapi/',
    liveUrl: github + '/GENAI-API',
    repoUrl: github + '/GENAI-API',
    theme: 'learnapi',
    summary:
      'A React and TypeScript starter with a FastAPI backend for exploring OpenRouter integration.',
    overview:
      'LearnAPI connects a typed React + TypeScript frontend with a modular FastAPI service layer for rapid testing of model routing and prompt workflows through OpenRouter.',
    sections: [
      {
        heading: 'Clean Frontend-to-Model Contract',
        body: 'Separates API key handling, schema validation, and response streaming cleanly on the FastAPI backend while keeping the client UI fast and strongly typed.',
      },
    ],
  },
  {
    slug: 'hybrid-rag-api',
    name: 'Hybrid RAG API',
    shortSubtitle: 'FastAPI + Ollama Retrieval Pipeline',
    category: 'GenAI systems',
    badge: 'Built · GenAI',
    type: 'built',
    year: '2026',
    stack: 'Python · FastAPI · Ollama',
    href: '/work/hybrid-rag-api/',
    liveUrl: '/journey/#second-year',
    repoUrl: '',
    theme: 'rag',
    summary:
      'FastAPI + Ollama exploration of retrieval, local inference, memory and modular APIs.',
    overview:
      'Built during May–June 2026, Hybrid RAG API connects document ingestion, vector retrieval, conversational memory, and local Ollama inference behind a modular FastAPI interface.',
    sections: [
      {
        heading: 'Grounded Local Inference',
        body: 'Designed to study chunking tradeoffs, retrieval precision, and response latency when running retrieval-augmented pipelines completely on local hardware.',
      },
    ],
  },
  {
    slug: 'cloudcostai',
    name: 'CloudCostAI',
    shortSubtitle: 'Applied ML Cloud Cost Forecaster',
    category: 'Applied ML',
    badge: 'Built · ML',
    type: 'built',
    year: '2026',
    stack: 'Python · ML · Flask',
    href: '/work/cloudcostai/',
    liveUrl: github + '/CloudCostAi',
    repoUrl: github + '/CloudCostAi',
    theme: 'cloudcost',
    summary:
      'Applied ML project for cloud-cost prediction, with a Flask interface and prediction workflow.',
    overview:
      'CloudCostAI turns infrastructure usage metrics into actionable monthly cost forecasts using scikit-learn regression pipelines served through a lightweight Flask web app.',
    sections: [
      {
        heading: 'Practical ML Deployment',
        body: 'Connects feature preprocessing, trained forecasting models, and an accessible web UI so teams can test resource scenarios before provisioning cloud workloads.',
      },
    ],
  },
  {
    slug: 'nmapanalyzer',
    name: 'NmapAnalyzer',
    shortSubtitle: 'C Network Security & MySQL Intelligence',
    category: 'Security engineering',
    badge: 'Built · Security',
    type: 'built',
    year: '2025–2026',
    stack: 'C · Nmap · MySQL',
    href: '/work/nmapanalyzer/',
    liveUrl: 'https://nmapanalyzer.onrender.com/',
    repoUrl: github + '/nmapanalyzer',
    theme: 'nmap',
    summary:
      'C-based network scanning and analysis tooling connected to MySQL for structured scan results.',
    overview:
      'NmapAnalyzer automates network scan orchestration in C and persists host, port, and service intelligence into a relational MySQL database for repeatable threat auditing and report generation.',
    sections: [
      {
        heading: 'Structured Scan Persistence',
        body: 'Moving beyond one-off terminal logs, persisting scan diffs in SQL makes longitudinal port exposure and service changes immediately queryable.',
      },
    ],
  },
  {
    slug: 'reconx',
    name: 'ReconX',
    shortSubtitle: 'Automated Web Enumeration Tooling',
    category: 'Security automation',
    badge: 'Built · Security automation',
    type: 'built',
    year: '2025–2026',
    stack: 'Node.js · FFUF · Gobuster',
    href: '/work/reconx/',
    liveUrl: github + '/ReconX',
    repoUrl: github + '/ReconX',
    theme: 'reconx',
    summary: 'Web reconnaissance automation project built around common enumeration tooling.',
    overview:
      'ReconX streamlines web enumeration workflows in Node.js by coordinating FFUF and Gobuster passes into clean, inspectable outputs during authorized security testing.',
    sections: [
      {
        heading: 'Repeatable Recon Pipelines',
        body: 'Wraps common wordlist fuzzing and directory discovery commands into a unified runner that reduces manual repetition.',
      },
    ],
  },
  {
    slug: 'loanapprovalai',
    name: 'LoanApprovalAI',
    shortSubtitle: 'End-to-End ML Classification Pipeline',
    category: 'Applied ML',
    badge: 'Built · ML',
    type: 'built',
    year: '2026',
    stack: 'Python · scikit-learn',
    href: '/work/loanapprovalai/',
    liveUrl: github + '/LoanApprovalAI',
    repoUrl: github + '/LoanApprovalAI',
    theme: 'loan',
    summary:
      'Classification project for learning the practical workflow around preprocessing, training and inference.',
    overview:
      'LoanApprovalAI implements a disciplined supervised classification workflow—data cleaning, feature encoding, cross-validated training, and reproducible inference—in scikit-learn.',
    sections: [
      {
        heading: 'Disciplined Modeling Loop',
        body: 'Focused on understanding how preprocessing decisions, feature balance, and evaluation metrics shape real-world classification reliability.',
      },
    ],
  },
  {
    slug: 'autonomous-red-team',
    name: 'Autonomous Red Team Project',
    shortSubtitle: 'Local-LLM Security Orchestration',
    category: 'Security / AI',
    badge: 'Built · Security / AI',
    type: 'built',
    year: '2026',
    stack: 'Python · Ollama · Security',
    href: '/work/autonomous-red-team/',
    liveUrl: github + '/Autonomous-Red-Team-Project',
    repoUrl: github + '/Autonomous-Red-Team-Project',
    theme: 'redteam',
    summary:
      'Local-LLM-oriented security automation experiment exploring planning and tool orchestration.',
    overview:
      'Combines local Ollama language models with structured Python security tooling to study how AI planners select, constrain, and interpret reconnaissance actions.',
    sections: [
      {
        heading: 'Bounded Agentic Security Research',
        body: 'Explores how tool schemas and explicit execution boundaries apply to security assessment workflows running on local models.',
      },
    ],
  },
  {
    slug: 'genai-track',
    name: 'AI/GenAI Engineering Track',
    shortSubtitle: '28-Phase Deep Learning to Production Plan',
    category: 'Learning system',
    badge: 'Active · Learning',
    type: 'research',
    year: '2026–2027',
    stack: 'PyTorch · Transformers · RAG',
    href: '/roadmap/',
    liveUrl: '/roadmap/',
    repoUrl: github + '/Ai-GenAi-Engineer',
    theme: 'roadmap',
    summary:
      'Systematic progression through neural networks, PyTorch, transformers, RAG, agents, fine-tuning, inference and deployment.',
    overview:
      'A 28-phase public engineering curriculum moving step by step from scratch neural networks and activation functions to PyTorch, CUDA benchmarking on DGX Spark, Transformers, MCP, LoRA/QLoRA, and production serving.',
    sections: [
      {
        heading: 'Learn · Build · Debug · Explain · Optimize · Deploy',
        body: 'Separates completed foundations from active phases and planned flagship builds so learning converts directly into benchmarked, deployable software.',
      },
    ],
  },
  {
    slug: 'production-local-ai-stack',
    name: 'Production local-AI stack',
    shortSubtitle: 'Unified GPU Inference & Serving Architecture',
    category: 'Future direction',
    badge: 'Future direction',
    type: 'future',
    year: 'Planned',
    stack: 'GPU · Inference · MLOps',
    href: '/roadmap/#phase-22',
    liveUrl: '/roadmap/#phase-22',
    repoUrl: '',
    theme: 'future',
    summary:
      'GPU-backed local inference, model discovery, developer tooling, evaluation, serving and deployment as one cohesive system.',
    overview:
      'Planned evolution unifying local model discovery, quantized GPU inference, developer IDE workflows, and reproducible container deployment.',
    sections: [],
  },
  {
    slug: 'ai-systems-observability',
    name: 'AI systems observability',
    shortSubtitle: 'Latency, Quality & Cost Tracing',
    category: 'Future direction',
    badge: 'Future direction',
    type: 'future',
    year: 'Planned',
    stack: 'Evals · Tracing · Metrics',
    href: '/roadmap/#phase-26',
    liveUrl: '/roadmap/#phase-26',
    repoUrl: '',
    theme: 'future',
    summary:
      'Evaluation and monitoring patterns for local and cloud LLM systems: latency, quality, failures, cost and reproducibility.',
    overview:
      'Structured evaluation harnesses measuring retrieval relevance, faithfulness, hallucination rates, token throughput, and memory efficiency.',
    sections: [],
  },
];

export const thoughts = [
  {
    date: 'Research Blueprint · NCET',
    title: '3D ULPIN Mapping System',
    excerpt:
      'A backward-compatible volumetric extension of India’s ULPIN land parcel framework using GIS, LiDAR & human-validated 3D reconstruction.',
    href: '/research/',
    image: '/images/research/system-architecture.png',
  },
  {
    date: '2026 → 2027 · DGX Spark',
    title: '28-Phase AI/GenAI Roadmap',
    excerpt:
      'From neural networks from scratch and PyTorch to transformers, RAG, agents, MCP, LoRA fine-tuning, and production serving.',
    href: '/roadmap/',
    image: '/images/hardware/dgx-spark.jpg',
  },
];

export const socials = [
  { label: 'GitHub', href: github, icon: 'github' },
  { label: 'LinkedIn', href: linkedin, icon: 'linkedin' },
  { label: 'Email', href: email, icon: 'mail' },
  { label: 'TuxNest', href: product, icon: 'terminal' },
];
