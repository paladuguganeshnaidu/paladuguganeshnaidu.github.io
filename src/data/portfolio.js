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
    eyebrow: 'Founder & lead developer',
    title: 'TuxNest',
    quote: 'I built TuxNest to give developers control over where their models run and which code changes they accept. I describe it as “India’s first plug and play hybrid AI agent with remote GPU.”',
    href: '/tuxnest/',
  },
  {
    eyebrow: 'April 2026 – present',
    title: 'ClinchWorks',
    quote: 'As an AI systems and full-stack engineer, I build interfaces, APIs and AI integrations for ClinchWorks, VoiceOMagic and Samartha Gamana Infra.',
    href: '/about/',
  },
  {
    eyebrow: 'Campus leadership',
    title: 'Google & Red Hat',
    quote: 'I organized workshops as a Google Student Ambassador and ranked in the top 46 of 4,000+ ambassadors. I now serve as a Red Hat Student Ambassador.',
    href: '/journey/#second-year',
  },
  {
    eyebrow: 'Certifications & coursework',
    title: 'AI, databases & security',
    quote: 'My training includes GitHub Copilot, Google Gemini, all three HackerRank SQL credentials and Cisco Ethical Hacker.',
    href: '/certifications/',
  },
];

export const featuredSlugs = ['tuxnest', 'gncore', '3d-ulpin', 'paper-orchestra'];

export const projects = [
  {
    slug: 'tuxnest',
    name: 'TuxNest',
    shortSubtitle: 'Hybrid AI Coding Agent · VS Code & Desktop',
    category: 'AI developer tools',
    badge: 'Active · Developer tools',
    type: 'active',
    year: '2026',
    role: 'Founder, Creator & Lead Developer',
    stack: 'VS Code · Ollama · SSH · Windows LPAC',
    href: '/work/tuxnest/',
    ctaLabel: 'Case study →',
    liveUrl: product,
    repoUrl: github + '/tuxnest',
    secondaryUrl: '/tuxnest/',
    secondaryLabel: 'Product overview',
    theme: 'tuxnest',
    summary:
      'TuxNest lets developers work with a model on their laptop or connect to a GPU they control over SSH. They can review a proposed change before it reaches the codebase.',
    overview:
      'I wanted to keep the review process the same whether a model runs locally or on a separate machine. TuxNest brings questions, plans and file changes into one workflow in VS Code. TuxNest Desktop offers a standalone workspace on Windows.',
    highlights: [
      'Ask explores code, Plan outlines the work and Agent proposes changes for review.',
      'Checkpoints let developers roll back edits from a single turn.',
      'The VS Code extension is on Visual Studio Marketplace and TuxNest Desktop is on the Microsoft Store.',
    ],
    sections: [
      {
        heading: 'What leaves the laptop?',
        body: 'With local Ollama inference, prompts and project context stay on the developer’s machine. For larger models, the extension can reach a remote Ollama server through SSH. The remote host receives the prompt and selected context, so its access and retention policies matter.',
      },
      {
        heading: 'Reviewing a change',
        body: 'A developer can inspect the proposed diff, approve a command and read its output. If a test fails, the command output stays available for diagnosis. A checkpoint gives the developer a way back to the files from before that turn.',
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
    role: 'Author & Maintainer',
    stack: 'Python · PyPI · Markdown Workflows',
    href: '/work/gncore/',
    ctaLabel: 'Case study →',
    liveUrl: 'https://pypi.org/project/gncore/',
    repoUrl: github + '/gncoresite',
    repoLabel: 'Website source',
    theme: 'gncore',
    summary:
      'A Python package for storing reusable AI workflows in Markdown. Teams can review a workflow in Git alongside the code that uses it.',
    overview:
      'Released on PyPI in August 2026, GNCore packages repeatable AI engineering routines into readable, version-controlled Markdown workflow specs executable across Python repositories.',
    highlights: [
      'Published and versioned on PyPI (pip install gncore) with multi-release history.',
      'Markdown-native workflow definitions that live alongside source code in Git.',
      'Expanded from prompt templates into reusable machine learning and systems engineering patterns.',
    ],
    sections: [
      {
        heading: 'Reusable Markdown-First Specifications',
        body: 'Instead of copying brittle prompt glue and ad-hoc Python scripts between projects, GNCore keeps workflow logic declarative in repository-native Markdown files—making changes diffable in pull requests and portable across teams.',
      },
      {
        heading: 'Evolution Toward Systems & ML Engineering',
        body: 'Across successive PyPI releases, GNCore expanded beyond general prompt wrappers to support structured workflows for machine learning experimentation, evaluation checklists, and systems engineering tasks.',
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
    role: 'Co-Author & Prototype Architect (NCET Team)',
    stack: '3D · GIS · CesiumJS · PostGIS · Python',
    href: '/work/3d-ulpin/',
    ctaLabel: 'Case study →',
    liveUrl: '/sihresearch/',
    repoUrl: github + '/3dulpin',
    secondaryUrl: '/research/',
    secondaryLabel: 'Research overview',
    theme: 'ulpin',
    summary:
      'Our NCET team proposed a way to register individual floors, apartments and underground spaces while keeping India’s existing land parcel IDs. We tested the idea with synthetic parcels in CesiumJS.',
    overview:
      'Developed for SIH 2026 Problem 26011 alongside our NCET team under Dr. Bhargava R, 3D ULPIN preserves India’s existing 14-character ground parcel identifier (ULPIN) while attaching hierarchical Volumetric Property Reference IDs (VPRIDs) for multi-storey units, basements, utilities, and air-rights.',
    highlights: [
      'Hierarchical identifier scheme: [ULPIN]/BLD-[id]/F-[floor]/U-[unit] preserving 2D legal continuity.',
      'Demonstration dataset with 60 synthetic parcels, 25 buildings, 114 floors, and 216 volumetric units in CesiumJS.',
      'Multi-format ingestion (JSON, JSONL, GeoJSON, CityJSON) with automated topology diagnostics (PASS / WARNING / CONFLICT / ERROR) and surveyor sign-off.',
    ],
    sections: [
      {
        heading: 'Five-Tier Async GIS & Surveyor-in-the-Loop Architecture',
        body: 'Raw UAV imagery, LiDAR point clouds, CAD/BIM plans, and GNSS/CORS controls align to a common coordinate reference system before asynchronous workers extract building footprints, estimate roof heights, and generate candidate watertight 3D solids. Every candidate solid passes automated geometric validity checks and mandatory licensed surveyor review prior to PostGIS registration.',
      },
      {
        heading: 'Open Standards & Prototype Implementations',
        body: 'Aligned with ISO 19152 (LADM), OGC CityGML 3.0, and OGC 3D Tiles streaming in CesiumJS. Accompanying prototypes (3dulpin and 3D-ULPIN-DEMO) implement Viewer, Surveyor, and Admin role workflows, floor prism calculations across [zmin, zmax] bounds, and structured audit logging.',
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
    role: 'Developer',
    stack: 'Python · Multi-Agent · LaTeX',
    href: '/work/paper-orchestra/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/paper-orchestra',
    repoUrl: github + '/paper-orchestra',
    theme: 'paper',
    summary:
      'PaperOrchestra turns experiment notes into a LaTeX draft. Separate agents outline the paper, collect literature, draft sections and generate figures for researcher review.',
    overview:
      'PaperOrchestra coordinates specialized authoring agents for outline design, literature synthesis, section drafting, content refinement, and automated plot/diagram generation while preserving full researcher oversight.',
    highlights: [
      'Modular multi-agent pipeline: Outline → Literature Review → Section Writing → Refinement → Plotting.',
      'Automated literature search and synthesis integrated directly into draft citations.',
      'Outputs publication-ready LaTeX manuscripts formatted to conference templates with generated experimental plots.',
    ],
    sections: [
      {
        heading: 'From Raw Experimental Logs to Structured LaTeX',
        body: 'Researchers often maintain scattered experiment logs, notebooks, and figures. PaperOrchestra separates structural outlining, related-work synthesis, prose refinement, and figure plotting into distinct agent stages so technical claims remain traceable to source notes.',
      },
      {
        heading: 'Visual & Template Automation',
        body: 'Includes dedicated plotting and conceptual diagram integration alongside template-aware LaTeX generation, reducing manual formatting overhead without obscuring underlying data.',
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
    role: 'Creator & Full-Stack Developer',
    stack: 'Python 3.11+ · NVIDIA Nemotron · OIDC · PDF',
    href: '/work/lumidesk-ai/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/lumidesk-ai',
    repoUrl: github + '/lumidesk-ai',
    theme: 'lumidesk',
    summary:
      'Students can explore a concept through diagrams and short quizzes, then draft a report using the layout of an authorized PDF template.',
    overview:
      'Built in Python 3.11+, LumiDesk AI pairs NVIDIA Nemotron-backed concept breakdowns (examples, step-by-step explanations, Mermaid diagrams, and knowledge checks) with a structured PDF Report Studio and Google OpenID Connect authentication.',
    highlights: [
      'Visual Learning Assistant generating structured steps, Mermaid diagrams, and quick comprehension checks.',
      'AI Report Studio analyzing authorized text-based PDF templates, generating original project content, and exporting review-ready PDFs preserving geometry.',
      'Passwordless Google OIDC authentication plus allowlisted Admin Console for usage and readiness tracking.',
    ],
    sections: [
      {
        heading: 'Geometry-Preserving Report Studio & Learning Flow',
        body: 'Instead of forcing students into plain text exports, the AI Report Studio inspects authorized template PDFs to retain original layout geometry and non-text artwork while populating structured project prose. Paired with visual Mermaid concept walkthroughs, students move smoothly from understanding to submission.',
      },
    ],
  },
  {
    slug: 'tuxnest-websites',
    name: 'TuxNest product sites',
    shortSubtitle: 'Product documentation & deployment',
    category: 'Web engineering',
    badge: 'Built · Product websites',
    type: 'built',
    year: '2026',
    role: 'Developer & maintainer',
    stack: 'HTML · CSS · Python · Cloudflare Pages',
    href: '/work/tuxnest-websites/',
    liveUrl: product,
    repoUrl: github + '/tuxnest-websites',
    secondaryUrl: '/tuxnest/',
    secondaryLabel: 'Product overview',
    theme: 'sites',
    summary:
      'The TuxNest websites help developers compare the Windows app, VS Code extension and remote GPU options. Each site has its own guides and deployment.',
    overview:
      'A developer looking for a VS Code extension needs a different starting point from someone sizing a GPU. I split the documentation into product sites and kept a common entry point for comparing them.',
    highlights: [
      'The main site links to dedicated Desktop, VS Code and SSH guides.',
      'Static HTML keeps installation links and setup guidance readable without a client-side app.',
      'Python validation and GitHub Actions check the sites before deployment to Cloudflare Pages.',
    ],
    sections: [
      {
        heading: 'From hardware to installation',
        body: 'The SSH site organizes GPU guidance by model size. The Desktop and VS Code sites then point visitors to the relevant store and explain the workflow in that environment.',
      },
      {
        heading: 'Publishing several sites together',
        body: 'Each product directory includes its own assets, redirects and metadata. Keeping them in one repository lets me review cross-site navigation in one pull request and verify the live responses after publishing.',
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
    role: 'Full-Stack Developer',
    stack: 'React · Vite · TypeScript · FastAPI · OpenRouter',
    href: '/work/learnapi/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/GENAI-API',
    repoUrl: github + '/GENAI-API',
    theme: 'learnapi',
    summary:
      'A full-stack starter application pairing a React + Vite + TypeScript frontend with a FastAPI backend integrated with OpenRouter.',
    overview:
      'LearnAPI establishes a clean separation between a typed client interface and a FastAPI orchestration layer for testing multi-model completions and prompt contracts through OpenRouter.',
    highlights: [
      'Strongly typed React + Vite + TypeScript frontend communicating over HTTP JSON APIs.',
      'FastAPI backend isolating API credentials, request validation, and model routing.',
      'Modular OpenRouter adapter enabling model switching without frontend rewrites.',
    ],
    sections: [
      {
        heading: 'Frontend-to-Model Architecture',
        body: 'By keeping all OpenRouter keys, schema validation, and model-selection rules inside FastAPI rather than exposing credentials in browser code, the starter provides a clean baseline for production GenAI web apps.',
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
    role: 'Backend & AI Engineer',
    stack: 'Python · FastAPI · Ollama · Embeddings',
    href: '/work/hybrid-rag-api/',
    ctaLabel: 'Case study →',
    liveUrl: '/journey/#second-year',
    repoUrl: '',
    theme: 'rag',
    summary:
      'FastAPI + Ollama exploration of retrieval, local inference, conversational memory and modular APIs.',
    overview:
      'Built during May–June 2026, Hybrid RAG API connects document chunking, dense vector retrieval, memory state, and local Ollama inference behind clean FastAPI endpoints.',
    highlights: [
      'Document ingestion and chunk-overlap tuning for grounded context injection.',
      'Fully local LLM generation via Ollama without external inference dependencies.',
      'Modular FastAPI service boundaries isolating retrieval, memory, and generation.',
    ],
    sections: [
      {
        heading: 'Grounded Local Inference Pipeline',
        body: 'Focused on understanding retrieval failure modes—chunk boundary splits, top-k recall, and latency tradeoffs—when serving retrieval-augmented pipelines directly against local models.',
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
    role: 'ML & Backend Developer',
    stack: 'Python · Flask 3.0 · scikit-learn · SQLite · Chart.js',
    href: '/work/cloudcostai/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/CloudCostAi',
    repoUrl: github + '/CloudCostAi',
    theme: 'cloudcost',
    summary:
      'Applied ML Flask web application for cloud-cost prediction with saved model artifacts, SQLite prediction history, Chart.js dashboards, and CSV export.',
    overview:
      'CloudCostAI pairs a trained scikit-learn preprocessing and regression pipeline (`models/`) with a Flask 3.0 web interface, SQLite history persistence, and an admin analytics view.',
    highlights: [
      'Saved scikit-learn model & preprocessor pipeline served dynamically via Flask 3.0.',
      'SQLite prediction history store with Chart.js visualizations and one-click CSV export.',
      'Admin dashboard and Render production service configuration included in repo.',
    ],
    sections: [
      {
        heading: 'End-to-End Inference & Telemetry Workflow',
        body: 'Instead of stopping at a Jupyter notebook, CloudCostAI wraps feature preprocessing and trained estimators into a persistent Flask web service so teams can compare infrastructure sizing scenarios and export historical estimates.',
      },
    ],
  },
  {
    slug: 'nmapanalyzer',
    name: 'NmapAnalyzer',
    shortSubtitle: 'C Network Security & SQLite/MySQL Intelligence',
    category: 'Security engineering',
    badge: 'Built · Security',
    type: 'built',
    year: '2025–2026',
    role: 'Systems & Security Developer',
    stack: 'C · TCP Sockets · SQLite / MySQL · REST UI',
    href: '/work/nmapanalyzer/',
    ctaLabel: 'Case study →',
    liveUrl: 'https://nmapanalyzer.onrender.com/',
    repoUrl: github + '/nmapanalyzer',
    theme: 'nmap',
    summary:
      'C-based network reconnaissance and security analysis application combining native TCP probing, banner/header inspection, SQL persistence, a browser UI, and optional AI summaries.',
    overview:
      'Written in C (`Browser UI → C HTTP server → scanner engine → SQL`), NmapAnalyzer runs prioritized port probes and banner/HTTP header inspections, persists scan history in SQL, and generates defensive hardening summaries via local heuristics or optional OpenRouter integration.',
    highlights: [
      'Custom C HTTP server & native TCP socket scanner engine with domain/IP resolution.',
      'Relational scan history & REST endpoints for scans, scan details, saved AI output, and health.',
      'Local heuristic fallback ensures security summaries work offline without external API keys.',
    ],
    sections: [
      {
        heading: 'Native C Engine with Structured Persistence',
        body: 'Combining low-level C socket scanning with relational SQL persistence turns ephemeral terminal port scans into queryable longitudinal datasets accessible through a lightweight browser dashboard.',
      },
    ],
  },
  {
    slug: 'reconx',
    name: 'ReconX',
    shortSubtitle: 'Automated Web Enumeration CLI',
    category: 'Security automation',
    badge: 'Built · Security automation',
    type: 'built',
    year: '2025–2026',
    role: 'Security Automation Developer',
    stack: 'Node.js · crt.sh · Nmap · FFUF · Gobuster',
    href: '/work/reconx/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/ReconX',
    repoUrl: github + '/ReconX',
    theme: 'reconx',
    summary:
      'Node.js reconnaissance CLI for authorized security assessments automating subdomain discovery, Nmap profiles, header checks, CVE correlation, and JSON reporting.',
    overview:
      'ReconX chains early attack-surface discovery into a deterministic pipeline: `Target → Subdomains (crt.sh) → Nmap → Headers → Technology → Local CVE Correlation → Directory Probe → Timestamped JSON Report`.',
    highlights: [
      'Certificate-transparency subdomain discovery via crt.sh plus lightweight subdomain expansion.',
      'Multi-profile Nmap scanning, HTTP security-header audits, and banner technology detection.',
      'Local version-range CVE correlation and directory probing outputting timestamped JSON reports.',
    ],
    sections: [
      {
        heading: 'Unified Authorized Assessment Pipeline',
        body: 'Automates repetitive initial enumeration steps into structured JSON artifacts so security analysts spend time interpreting exposure rather than manually re-running separate CLI scanners.',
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
    role: 'ML Developer',
    stack: 'Python · scikit-learn · pandas · joblib',
    href: '/work/loanapprovalai/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/LoanApprovalAI',
    repoUrl: github + '/LoanApprovalAI',
    theme: 'loan',
    summary:
      'Supervised classification scaffold covering data preparation, preprocessing, model evaluation, and joblib artifact serialization.',
    overview:
      'LoanApprovalAI structures a reproducible tabular ML workflow using pandas, NumPy, scikit-learn, seaborn, and joblib while explicitly scoping governance boundaries for educational use.',
    highlights: [
      'Structured preprocessing and train/evaluation pipeline in scikit-learn.',
      'Exploratory visualization with matplotlib and seaborn plus serialized joblib model artifacts.',
      'Explicitly documents educational scope and fairness/compliance boundaries.',
    ],
    sections: [
      {
        heading: 'Disciplined Tabular ML Workflow',
        body: 'Built to practice clean train/test splits, feature encoding, metric evaluation, and reproducible model persistence without data leakage.',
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
    role: 'AI & Security Engineer',
    stack: 'Python · Ollama · Planner-Executor-Analyzer',
    href: '/work/autonomous-red-team/',
    ctaLabel: 'Case study →',
    liveUrl: github + '/Autonomous-Red-Team-Project',
    repoUrl: github + '/Autonomous-Red-Team-Project',
    theme: 'redteam',
    summary:
      'Python reconnaissance and vulnerability-intelligence agent coordinating authorized assessment tools in a bounded Planner → Executor → Analyzer loop with optional Ollama enrichment.',
    overview:
      'Structured around modular `core/` adapters for configuration, logging, persistent session state, and local Ollama LLM enrichment under strict timeouts, retries, and iteration limits.',
    highlights: [
      'Explicit Planner → Executor → Analyzer execution loop with persistent session state.',
      'Configurable command timeouts, retry policies, and hard iteration bounds.',
      'Optional local Ollama finding enrichment generating structured assessment reports.',
    ],
    sections: [
      {
        heading: 'Bounded Agentic Execution',
        body: 'Demonstrates how LLM-assisted security tooling can remain controllable by separating planning from bounded tool execution, logging every command, and capping iteration budgets.',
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
    role: 'Self-Directed Curriculum',
    stack: 'PyTorch · Transformers · RAG · MCP · LoRA',
    href: '/roadmap/',
    ctaLabel: 'View roadmap →',
    liveUrl: '/roadmap/',
    repoUrl: github + '/Ai-GenAi-Engineer',
    theme: 'roadmap',
    summary:
      'Systematic 28-phase progression through neural networks, PyTorch, transformers, RAG, agents, fine-tuning, inference and deployment.',
    overview:
      'A public 28-phase engineering curriculum moving step by step from scratch neural networks and activation functions to PyTorch, CUDA benchmarking on DGX Spark, Transformers, MCP, LoRA/QLoRA, and production serving.',
    highlights: [],
    sections: [],
  },
  {
    slug: 'production-local-ai-stack',
    name: 'Production local-AI stack',
    shortSubtitle: 'Unified GPU Inference & Serving Architecture',
    category: 'Future direction',
    badge: 'Future direction',
    type: 'future',
    year: 'Planned',
    role: 'Planned Architecture',
    stack: 'GPU · Inference · MLOps',
    href: '/roadmap/#phase-22',
    ctaLabel: 'Roadmap phase →',
    liveUrl: '/roadmap/#phase-22',
    repoUrl: '',
    theme: 'future',
    summary:
      'GPU-backed local inference, model discovery, developer tooling, evaluation, serving and deployment as one cohesive system.',
    overview: '',
    highlights: [],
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
    role: 'Planned Architecture',
    stack: 'Evals · Tracing · Metrics',
    href: '/roadmap/#phase-26',
    ctaLabel: 'Roadmap phase →',
    liveUrl: '/roadmap/#phase-26',
    repoUrl: '',
    theme: 'future',
    summary:
      'Evaluation and monitoring patterns for local and cloud LLM systems: latency, quality, failures, cost and reproducibility.',
    overview: '',
    highlights: [],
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
