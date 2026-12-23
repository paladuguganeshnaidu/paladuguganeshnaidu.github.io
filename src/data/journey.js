import { github, linkedin } from './profile';
const repo = (name) => github + '/' + name;
const credentials = '/certifications/';
export const years = [
  {
    id: 'first-year',
    label: 'First year',
    period: '2024–25',
    title: 'Computer science foundations',
    lead: 'I began my B.Tech at NCET, learning how programs, databases and the web work together.',
    entries: [
      [
        'September 2024',
        'B.Tech in Computer Science',
        'I joined Nagarjuna College of Engineering and Technology in Karnataka. My degree runs from September 2024 to 2028.',
        ['About me', '/about/'],
      ],
      [
        '2024–25',
        'Computer science + software foundations',
        'My first year covered programming, data structures, databases and web development. Python and SQL became my everyday tools. Linux and Git helped me run and track my own work.',
        ['Technical toolkit', '/myworld/'],
      ],
      [
        '2024–25',
        'Security practice',
        'I started exploring how websites handle input and access. Hands-on labs gave me a way to study application security alongside development.',
        ['TryHackMe profile', 'https://tryhackme.com/p/ganeshnaidupaladugu'],
      ],
    ],
  },
  {
    id: 'second-year',
    label: 'Second year',
    period: '2025–26',
    title: 'From coursework to products',
    lead: 'I joined ToriiMinds, took on engineering work at ClinchWorks and led student workshops for Google.',
    entries: [
      [
        'August 2025',
        'ToriiMinds',
        'I joined ToriiMinds as a trainee in Karnataka while continuing my computer science degree.',
        ['Professional profile', linkedin],
      ],
      [
        'August–October 2025',
        'Programming, databases and cybersecurity',
        'I completed Python coursework with Cisco and Red Hat, cybersecurity fundamentals with IBM and Cisco, and Cisco C Essentials 1. I earned all three HackerRank SQL credentials and completed Deloitte Australia’s Cyber Job Simulation on Forage.',
        ['View credentials', credentials],
      ],
      [
        'November 2025 – March 2026',
        'Applied ML + security automation',
        'I worked on NmapAnalyzer and ReconX while studying how to store and interpret security data. In parallel, I began using scikit-learn for classification and forecasting.',
        ['Project archive', '/work/'],
      ],
      [
        'April 2026',
        'AI Systems & Full-Stack Engineer at ClinchWorks',
        'In Bengaluru I took on interface development, APIs, databases, authentication, AI integrations and cloud deployment. My work included ClinchWorks, VoiceOMagic, Samartha Gamana Infra and my developer platform.',
        ['ClinchWorks', 'https://www.clinchworks.in/'],
      ],
      [
        'May–July 2026',
        'Google Student Ambassador',
        'I organized campus events, workshops and peer learning sessions around Google technologies. The role gave me a chance to explain technical ideas to other students.',
        ['Experience', '/about/'],
      ],
      [
        'May–June 2026',
        'GenAI systems',
        'I started connecting language models to web applications. I built a retrieval pipeline with FastAPI and Ollama, and explored React and TypeScript with a FastAPI backend in LearnAPI.',
        ['LearnAPI', repo('GENAI-API')],
      ],
      [
        'July 2026',
        'Machine learning for prediction',
        'CloudCostAI explored forecasting cloud costs. In LoanApprovalAI I worked through preprocessing, model training and classification. I also explored résumé shortlisting.',
        ['CloudCostAI', repo('CloudCostAi')],
        ['LoanApprovalAI', repo('LoanApprovalAI')],
      ],
    ],
  },
  {
    id: 'third-year',
    label: 'Third year',
    period: '2026–present',
    title: 'Research and founding TuxNest',
    lead: 'I published GNCore, worked on 3D land records with my research team and founded TuxNest.',
    entries: [
      [
        'August 2026',
        'GNCore on PyPI',
        'I published the first versions of GNCore, a Python package for reusable, Markdown-based AI workflows. Later releases expanded its focus to machine learning and systems engineering.',
        ['Release history', 'https://pypi.org/project/gncore/#history'],
      ],
      [
        'September 2026',
        '3D ULPIN Mapping System',
        'Our team proposed a way to identify individual floors, shared areas and underground spaces while retaining India’s existing land parcel identifiers. The research blueprint combines GIS, LiDAR and 3D reconstruction.',
        ['Research paper', '/sihresearch/'],
        ['Prototype', repo('3D-ULPIN-DEMO')],
      ],
      [
        'September 2026',
        'Founding TuxNest',
        'I created TuxNest to give developers a choice between local models and remote GPU inference. As founder and maintainer, I lead the product, the VS Code extension and the review workflow for changes.',
        ['TuxNest', '/tuxnest/'],
        ['Extension source', repo('tuxnest')],
      ],
      [
        'November 2026',
        'TuxNest Desktop and LumiDesk AI',
        'I published a Windows preview of TuxNest Desktop. For students, LumiDesk AI combines visual explanations and knowledge checks with a report studio.',
        ['Desktop releases', repo('tuxnestdesktop-releases')],
        ['LumiDesk AI', repo('lumidesk-ai')],
      ],
      [
        'December 2026',
        'AI-assisted research writing',
        'My public research projects include PaperOrchestra, a multi-agent framework for turning notes and experimental logs into structured LaTeX manuscripts.',
        ['PaperOrchestra', repo('paper-orchestra')],
      ],
      [
        'December 2026',
        'Publishing the TuxNest product sites',
        'I brought the TuxNest websites into one repository, with separate guides for Desktop, VS Code and SSH. The sites use GitHub Actions for validation and Cloudflare Pages for hosting.',
        ['Web engineering case study', '/work/tuxnest-websites/'],
        ['Desktop demo site', repo('demotuxnest')],
      ],
      [
        'Current',
        'Community and engineering',
        'Alongside my degree, I work at ClinchWorks, continue training with ToriiMinds and serve as a Red Hat Student Ambassador. My current engineering focus is making local AI tools easier to configure and verify.',
        ['Engineering lab', '/lab/'],
      ],
      [
        'In progress',
        'Deep learning + production AI',
        'My learning plan moves from neural networks and PyTorch to transformers, retrieval, model serving and evaluation. The roadmap separates completed phases from ongoing work and future goals.',
        ['28-phase roadmap', '/roadmap/'],
      ],
    ],
  },
];
