export const PROFILE = {
  name: 'M. Gowri Harshitha',
  handle: 'gowriharshitha9',
  role: 'Frontend Engineer & CS Undergrad',
  status: 'OPEN TO INTERNSHIPS // 2026',
  location: 'India',
  email: 'gowriharshitha.936@gmail.com',
  github: 'https://github.com/gowriharshitha9',
  linkedin: 'www.linkedin.com/in/gowri-harshitha-mukkollu-a42049357',
  tagline:
    'Building crisp, responsive React applications, interactive developer tools, and multimodal AI interfaces with zero-fluff engineering.',
};

export const PROJECTS = [
  {
    id: 'pulsemetrics',
    number: '01',
    title: 'PulseMetrics',
    subtitle: 'INR SaaS Revenue & GST Compliance Console',
    category: 'Frontend Systems',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Lucide', 'tabular-nums'],
    repoUrl: 'https://github.com/gowriharshitha9/pulsemetrics-dashboard',
    liveUrl: 'https://pulsemetrics-dashboard.vercel.app',
    summary:
      'Financial telemetry dashboard tracking INR MRR, UPI/NEFT settlements, GST filing status, and sortable customer ledger records with CSV export.',
    highlights: [
      'Engineered an interactive dual-series SVG revenue vs. burn trajectory chart with hover scrubbers.',
      'Implemented Indian number formatting (en-IN) with tabular numerals to eliminate layout jitter.',
      'Built keyboard-accessible search (/) and instant client-side CSV ledger generation.',
    ],
  },
  {
    id: 'taskflow',
    number: '02',
    title: 'TaskFlow',
    subtitle: 'Keyboard-First Kanban Sprint Board',
    category: 'Frontend Systems',
    year: '2026',
    stack: ['React', 'HTML5 Drag & Drop', 'localStorage', 'Tailwind'],
    repoUrl: 'https://github.com/gowriharshitha9/taskflow-kanban',
    liveUrl: 'https://taskflow-kanban.vercel.app',
    summary:
      'Zero-dependency sprint workspace featuring native HTML5 drag-and-drop columns, priority filtering, task slide-over editing, and persistent state.',
    highlights: [
      'Built native HTML5 drag-and-drop column transitions without heavy third-party DnD libraries.',
      'Added global keyboard bindings (C to create task, / to filter, Esc to close modals).',
      'Persisted complete board state cleanly in localStorage with one-click demo sprint reset.',
    ],
  },
  {
    id: 'atmos',
    number: '03',
    title: 'Atmos',
    subtitle: 'Live Global Weather & US AQI Telemetry',
    category: 'Live APIs',
    year: '2026',
    stack: ['React', 'Open-Meteo API', 'AbortController', 'SVG Charts'],
    repoUrl: 'https://github.com/gowriharshitha9/atmos-weather',
    liveUrl: 'https://atmos-weather.vercel.app',
    summary:
      'Dual-stream meteorological and air quality monitor fetching live forecasts, PM2.5/PM10 particulates, and 24-hour temperature curves for any city.',
    highlights: [
      'Orchestrated parallel Promise.all requests across Open-Meteo Forecast and Air Quality APIs.',
      'Implemented debounced city geocoding search with AbortController request cancellation.',
      'Integrated browser GPS geolocation, pinned city stations, and °C/°F unit toggling.',
    ],
  },
  {
    id: 'docudraft',
    number: '04',
    title: 'DocuDraft',
    subtitle: 'Split-Pane Markdown Spec & RFC Editor',
    category: 'Frontend Systems',
    year: '2026',
    stack: ['React', 'Custom Parser', 'Blob Export', 'Tailwind'],
    repoUrl: 'https://github.com/gowriharshitha9/docudraft-editor',
    liveUrl: 'https://docudraft-editor.vercel.app',
    summary:
      'Distraction-free engineering writing studio with a zero-dependency Markdown-to-HTML parser, keyboard formatting shortcuts, and .md/.html export.',
    highlights: [
      'Wrote a custom line-by-line Markdown parser supporting fenced code blocks, task checklists, and callouts.',
      'Engineered selection-aware Ctrl+B, Ctrl+I, Ctrl+K, and Tab indentation handlers inside the textarea.',
      'Built client-side Blob download pipelines for exporting raw .md or standalone styled .html files.',
    ],
  },
  {
    id: 'velvet-bean',
    number: '05',
    title: 'Velvet Bean Roasters',
    subtitle: 'Specialty Roastery Storefront & Brew Menu',
    category: 'Frontend Systems',
    year: '2026',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Responsive UI'],
    repoUrl: 'https://github.com/gowriharshitha9/velvet-bean-roasters',
    liveUrl: 'https://velvet-bean-roasters.vercel.app',
    summary:
      'Editorial specialty coffee storefront showcasing single-origin roast profiles, tasting notes, interactive brew filtering, and responsive layout grids.',
    highlights: [
      'Crafted warm editorial typography and responsive product cards tailored for specialty retail.',
      'Structured modular React components for roast origin filtering and tasting note telemetry.',
      'Optimized mobile-first navigation and asset loading for fast deployment on Vercel.',
    ],
  },
];

export const STACK_GROUPS = [
  {
    category: 'FRONTEND & UI',
    items: ['React 19', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Vite', 'SVG & Canvas'],
  },
  {
    category: 'APIS & DATA',
    items: ['REST APIs', 'Async / AbortController', 'localStorage State', 'JSON / CSV Pipelines'],
  },
  {
    category: 'AI & BACKEND EXPOSURE',
    items: ['Python', 'FastAPI', 'RAG Pipelines', 'Multimodal Emotion Recognition'],
  },
  {
    category: 'WORKFLOW & DEPLOY',
    items: ['Git & GitHub', 'Vercel CI/CD', 'ESLint', 'VS Code'],
  },
];

export const RESEARCH_HIGHLIGHTS = [
  {
    title: 'Multimodal Emotion Recognition System',
    tag: 'IEEE Research Paper',
    detail:
      'Evaluated cross-modal emotion classification across text (GoEmotions), facial expressions (FER2013), and speech (RAVDESS) with comparative confusion matrix analysis.',
  },
  {
    title: 'Multilingual Voice & Text Service Assistant',
    tag: 'RAG + FastAPI + React',
    detail:
      'Architected a multilingual government service assistant combining Retrieval-Augmented Generation, FastAPI endpoints, and a responsive React/Vite frontend.',
  },
];
export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering (CSE)',
    institution: 'Dr RVR NRI Deemed to be University',
    period: '2023 — 2027',
    status: 'UNDERGRADUATE // IN PROGRESS',
    highlights: [
      'Core focus on Data Structures, Web Technologies, Operating Systems, and Machine Learning.',
      'Authored IEEE research on Multimodal Emotion Recognition across text, facial expression, and speech datasets.',
      'Built frontend & RAG architecture for a multilingual voice-and-text service assistant.',
    ],
  },
];