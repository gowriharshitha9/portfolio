export const PROFILE = {
  name: "M. Gowri Harshitha",
  role: "Web Developer",
  email: "gowriharshitha.936@gmail.com",
  github: "https://github.com/gowriharshitha9",
  linkedin: "https://www.linkedin.com/in/gowri-harshitha-mukkollu-a42049357",
  location: "India",
};

export const STACK_GROUPS = [
  {
    category: "FRONTEND",
    title: "Frontend & UI Architecture",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML5 Canvas & SVG",
    ],
  },
  {
    category: "BACKEND",
    title: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    category: "AI_ML",
    title: "AI, RAG & Data Systems",
    items: [
      "Gemini API",
      "Google AI Studio",
      "Retrieval-Augmented Generation (RAG)",
      "Structured JSON Outputs",
      "GoEmotions / FER2013 / RAVDESS",
    ],
  },
  {
    category: "TOOLS",
    title: "Developer Tooling & Cloud",
    items: [
      "Git & GitHub",
      "Vercel",
      "VS Code",
      "PyCharm",
      "AWS Builder Center",
      "BroadcastChannel & Web APIs",
    ],
  },
];

export const RESEARCH_HIGHLIGHTS = [
  {
    id: "multimodal-emotion-paper",
    title: "Multimodal AI-Powered Emotional Cognitive Analysis",
    venue: "IEEE-Style Research Paper & Clinical Prototype",
    date: "Oct 2026",
    summary:
      "Combined text (GoEmotions), facial expression (FER2013), and speech (RAVDESS) deep learning pipelines behind a Python FastAPI inference backend with normalized confusion matrices and cross-modal evaluation benchmarks.",
    tags: ["Python", "FastAPI", "Multimodal ML", "GoEmotions", "FER2013", "RAVDESS"],
  },
  {
    id: "nilm-smart-energy",
    title: "Smart Energy Disaggregation (NILM) & Fault Alert System",
    venue: "B.Tech 3rd-Year Hardware + ML Systems Project",
    date: "Dec 2026",
    summary:
      "Real-time appliance load disaggregation and electrical fault detection combining an ESP32 microcontroller, SCT-013-030 current sensor, ZMPT101B voltage sensor, and Python ML backend benchmarked on PLAID and WHITED datasets.",
    tags: ["ESP32", "IoT Sensors", "NILM", "Python ML", "PLAID / WHITED"],
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering (CSE)",
    institution: "Dr. RVR NRI Deemed to be University",
    period: "2024 – 2028",
    details:
      "3rd-Year Undergraduate • AWS Builders Club Member (@gowriharshitha) • HCLTech Young Turks 2026 Round 2 (AIR 4,471 / 98.44th Percentile)",
  },
];

export const projectCategories = [
  "All",
  "Hackathon",
  "Full-Stack & Web",
  "AI & Systems",
];

export const PROJECTS = [
  // ==========================================
  // DECEMBER 2026 HACKATHON PROJECTS (6 BUILDS)
  // ==========================================
  {
    id: "forensic-query-for06",
    number: "01",
    title: "ForensicQuery (FOR06)",
    tagline: "Evidence-Grounded AI Digital Forensics Assistant",
    category: "Hackathon",
    badge: "Hackathon Project • DECODEP HACKDAY 2.0 (ForensicTech Track — Challenge ID: FOR06)",
    date: "December 2026",
    featured: true,
    description:
      "An evidence-grounded AI investigative workstation built for DECODEP HACKDAY 2.0 (FOR06) that answers questions across fragmented case files with interactive verbatim quote highlighting, cross-document contradiction flags, and strict zero-hallucination abstention guardrails.",
    highlights: [
      "Closed-World Abstention Guardrail: Enforces strict evidence-grounded reasoning via Gemini Structured JSON Outputs (responseSchema), automatically abstaining with an 'Insufficient Evidence • Abstained' verdict whenever facts are missing from case files.",
      "Interactive Verbatim Citation Highlighting: Maps every factual claim to [DOC-XX] tags and verbatim excerpts; clicking any citation scrolls directly to the source file in the Evidence Repository and highlights the exact passage in yellow via a whitespace-normalized DOM matcher.",
      "Cross-Document Contradiction Detection: Objectively surfaces timeline and alibi conflicts across logs, witness statements, surveillance feeds, and device exports in a dedicated Investigative Note without asserting guilt.",
      "Two-Pane Archival Workstation & Live Ingestion: Preloaded with two multi-document synthetic forensic cases (Apex BioLabs Prototype Theft and Harbour Warehouse Fire Incident), one-click edge-case test chips, custom case creation, live + Add Evidence document uploads, and localStorage persistence.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Gemini API (gemini-3.5-flash-lite)",
      "Structured JSON Outputs (responseSchema)",
      "Tailwind CSS",
      "LocalStorage",
    ],
    github: "https://github.com/gowriharshitha9/forensic-query",
    live: "https://forensic-query.ai.studio",
  },
  {
    id: "gatecraft-lite",
    number: "02",
    title: "GateCraft (Lite) — Digital Logic Simulator",
    tagline: "Digital Logic Simulation & State Engine",
    category: "Hackathon",
    badge: "Hackathon Project",
    date: "December 2026",
    featured: true,
    description:
      "Interactive fixed-grid (24px snap) digital logic circuit simulator built with zero external graph or canvas libraries. Supports placing, dragging, wiring (cubic Bézier SVG paths), and deleting AND, OR, NOT, XOR, NOR, Toggle Input, Clock Pulse, and LED Output components with real-time HIGH (1) vs. LOW (0) signal states.",
    highlights: [
      "Double-buffered discrete tick evaluation engine (stepSimulation) preventing infinite recursion on stateful feedback circuits like cross-coupled NOR SR-Latches and 3-inverter Ring Oscillators.",
      "Live HTML5 Canvas square-wave Logic Analyzer / Timing Diagram plotting real-time signal transitions across ticks.",
      "Cascade deletion cleanup, built-in presets (SR-Latch, Half Adder, Ring Oscillator), automatic localStorage persistence, and .json export/import with collision-free ID sequencing.",
    ],
    tech: [
      "Vanilla HTML5",
      "CSS3",
      "SVG",
      "ES6+ JavaScript",
      "Pointer Events",
      "LocalStorage",
      "JSON",
    ],
    github: "https://github.com/gowriharshitha9/gatecraft-lite",
    live: "https://gatecraft-lite-six.vercel.app/",
  },
  {
    id: "logstream-50k-lite",
    number: "03",
    title: "LogStream 50K (Lite) — Zero-Jank Virtualized Terminal",
    tagline: "High-Performance DOM Virtualization & Log Inspector",
    category: "Hackathon",
    badge: "Hackathon Project",
    date: "December 2026",
    featured: true,
    description:
      "High-performance browser log inspector capable of rendering 50,000 initial microservice logs plus 25 live streaming logs per second with zero UI jank while strictly capping active .log-row DOM nodes at 60 elements maximum.",
    highlights: [
      "Fixed 60-node DOM pool (initRowPool) recycling pre-allocated rows in-place via textContent updates and GPU-composited translate3d positioning inside a full-height spacer container.",
      "Sticky auto-scroll that distinguishes human upward scroll intent from programmatic scroll updates to reveal a 'Jump to Latest Logs' button.",
      "Instant severity filtering (ALL, INFO, WARN, ERROR, DEBUG), XSS-safe DOM keyword/RegEx highlighting, O(1) Next/Previous Match jumping, Pause/Resume control, and live HTML5 Canvas error-rate sparkline.",
    ],
    tech: [
      "Vanilla HTML5",
      "CSS3",
      "ES6+ JavaScript",
      "HTML5 Canvas",
      "RequestAnimationFrame",
    ],
    github: "https://github.com/gowriharshitha9/logstream-50k-lite",
    live: "https://logstream-50k-lite-seven.vercel.app/",
  },
  {
    id: "portaltab-2window",
    number: "04",
    title: "PortalTab (2-Window Edition) — Cross-Window Physics Handoff",
    tagline: "Multi-Window Distributed State & Physics Sandbox",
    category: "Hackathon",
    badge: "Hackathon Project",
    date: "December 2026",
    featured: true,
    description:
      "Zero-dependency two-window physics sandbox designed to be opened side-by-side across two separate browser windows. Maps local viewport and browser chrome offsets into shared desktop screen coordinates so a slingshot-launched ball travels seamlessly between windows.",
    highlights: [
      "Automatic peer discovery and unique window identity (crypto.randomUUID()) over BroadcastChannel, illuminating the exact overlapping boundary with a glowing green portal seam.",
      "Frame-rate-independent delta-time physics loop (requestAnimationFrame) with single-shot handoff locking (handoffSent) preserving vertical alignment, velocity, and angle across windows.",
      "Continuous peer heartbeat watchdog (~1.2s timeout) and beforeunload teardown that automatically reverts open portal edges back into solid reflective walls when the neighboring window closes.",
    ],
    tech: [
      "Vanilla HTML5",
      "CSS3",
      "HTML5 Canvas",
      "ES6+ JavaScript",
      "BroadcastChannel API",
      "Window Geometry APIs",
    ],
    github: "https://github.com/gowriharshitha9/portaltab-2window",
    live: "https://portaltab-2window.vercel.app/",
  },
  {
    id: "pixel-replay",
    number: "05",
    title: "PixelReplay — 16×16 Pixel Art Studio & Time-Lapse Recorder",
    tagline: "Interactive Grid Graphics & Command-Pattern State History",
    category: "Hackathon",
    badge: "Hackathon Project",
    date: "December 2026",
    featured: true,
    description:
      "Pure Vanilla JS 16×16 DOM-grid pixel art studio featuring smooth continuous pointer-drag drawing, color palette and eraser tools, branching Undo/Redo stroke history, and animated step-by-step time-lapse replay of the artwork creation process.",
    highlights: [
      "Batched stroke-level state snapshots for clean Undo/Redo stack management without per-pixel memory bloat.",
      "Configurable time-lapse playback engine reconstructing every stroke chronologically onto the CSS Grid canvas, paired with PNG/JSON export and local state persistence.",
    ],
    tech: [
      "Vanilla HTML5",
      "CSS3 Grid",
      "ES6+ JavaScript",
      "Pointer Events",
      "LocalStorage",
    ],
    github: "https://github.com/gowriharshitha9/pixel-replay",
    live: "https://pixel-replay-taupe.vercel.app/",
  },
  {
    id: "cadence-lock",
    number: "06",
    title: "CadenceLock — Keystroke Dynamics & Behavioral Biometric Authenticator",
    subtitle: "Behavioral Biometrics & Client-Side Security Engine",
    category: "Hackathon",
    badge: "Hackathon Project",
    date: "December 2026",
    featured: true,
    summary:
      "Zero-dependency behavioral biometric authentication system built in pure Vanilla JavaScript that verifies user identity not just by what passphrase is typed, but by how it is typed—measuring sub-millisecond keystroke dwell times, flight latencies, and typing rhythm cadence in real time.",
    highlights: [
      "Captures high-resolution keydown and keyup timestamps via performance.now() to extract per-character dwell time (hold duration) and digraph flight time (inter-key transition latency) feature vectors across enrollment samples.",
      "Computes statistical baseline templates (mean and standard deviation per timing feature) stored locally in localStorage and evaluates authentication attempts using normalized Manhattan/Euclidean cadence distance scoring against an adjustable security threshold.",
      "Real-time HTML5 Canvas cadence waveform and rhythm visualizer comparing the enrolled baseline typing signature against live verification attempts, with instant lock/unlock telemetry and impostor rejection feedback.",
    ],
    stack: [
      "Vanilla HTML5",
      "CSS3",
      "HTML5 Canvas",
      "ES6+ JavaScript",
      "High-Resolution Timing (performance.now())",
      "LocalStorage",
    ],
    repoUrl: "https://github.com/gowriharshitha9/cadence-lock",
    liveUrl: "https://cadencelock-lite-jet.vercel.app/",
  },

  // ==========================================
  // EXISTING PORTFOLIO PROJECTS
  // ==========================================
  {
    id: "velvet-bean-cafe",
    number: "07",
    title: "Velvet Bean Cafe",
    tagline: "Interactive Cafe Storefront & Menu",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Responsive cafe storefront and digital menu experience featuring smooth UI transitions and interactive ordering previews.",
    highlights: [
      "Custom pastel UI components with Framer Motion micro-interactions.",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/gowriharshitha9/velvet-bean-cafe",
    live: "https://velvet-bean-cafe.vercel.app",
  },
  {
    id: "pulsemetrics-dashboard",
    number: "08",
    title: "PulseMetrics Dashboard",
    tagline: "Real-Time Analytics & KPI Tracker",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Modern analytics dashboard displaying real-time KPIs, interactive charts, and clean data visualization layouts.",
    highlights: [
      "Modular responsive grid architecture built with React and Vite.",
    ],
    tech: ["React", "Vite", "Tailwind CSS"],
    github: "https://github.com/gowriharshitha9/pulsemetrics-dashboard",
    live: "https://pulsemetrics-dashboard.vercel.app",
  },
  {
    id: "docudraft-editor",
    number: "09",
    title: "DocuDraft Editor",
    tagline: "Browser-Based Document Workspace",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Clean, distraction-free browser document drafting and formatting workspace with persistent local state.",
    highlights: [
      "Lightweight rich-text editing tools and instant export workflows.",
    ],
    tech: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/gowriharshitha9/docudraft-editor",
    live: "https://docudraft-editor.vercel.app",
  },
  {
    id: "atmos-weather",
    number: "10",
    title: "Atmos Weather",
    tagline: "Minimalist Weather Forecast App",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Minimalist weather forecast application with dynamic atmospheric state cards and live API integration.",
    highlights: [
      "Asynchronous REST API weather fetching with clean error and loading states.",
    ],
    tech: ["React", "REST API", "Tailwind CSS"],
    github: "https://github.com/gowriharshitha9/atmos-weather",
    live: "https://atmos-weather.vercel.app",
  },
  {
    id: "taskflow-board",
    number: "11",
    title: "TaskFlow Board",
    tagline: "Kanban Sprint Workflow Manager",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Kanban-style task management board built for organizing sprint workflows and tracking task progress.",
    highlights: [
      "Multi-column task state management with crisp Lucide iconography.",
    ],
    tech: ["React", "Tailwind CSS", "Lucide Icons"],
    github: "https://github.com/gowriharshitha9/Taskflow-board",
    live: "https://taskflow-board.vercel.app",
  },
  {
    id: "berry-task",
    number: "12",
    title: "Berry Task",
    tagline: "Pastel Productivity & Daily Planner",
    category: "Full-Stack & Web",
    date: "November 2026",
    featured: false,
    description:
      "Pastel-themed daily productivity and task tracker built with zero-dependency web standards.",
    highlights: [
      "Pure Vanilla HTML/CSS/JS architecture with localStorage persistence.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/gowriharshitha9/berry-task",
    live: "https://berry-task.vercel.app",
  },
  {
    id: "multimodal-emotion-ai",
    number: "13",
    title: "Multimodal Emotional Cognitive Analysis",
    tagline: "Text, Facial & Speech Emotion Recognition",
    category: "AI & Systems",
    date: "October 2026",
    featured: false,
    description:
      "Multimodal AI healthcare system combining text (GoEmotions), facial expression (FER2013), and speech (RAVDESS) models with a Python FastAPI backend.",
    highlights: [
      "Authored IEEE-style research paper with normalized confusion matrices and cross-modal benchmarks.",
    ],
    tech: ["Python", "FastAPI", "Deep Learning", "GoEmotions", "FER2013"],
    github: "https://github.com/gowriharshitha9",
    
  },
];