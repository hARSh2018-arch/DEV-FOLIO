export interface ProjectItem {
  id: string;
  title: string;
  domain: 'AI & ML' | 'Quantum Computing' | '3D Graphics' | 'Full-Stack & Vision';
  badge: string;
  accent: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  blueprintUrl?: string;
  status: string;
}

export interface AdvancementItem {
  id: string;
  tag: string;
  title: string;
  detail: string;
  color: string;
  icon: 'apple' | 'redstone' | 'robot' | 'sword';
}

export interface SkillGroup {
  category: string;
  enchant: string;
  color: string;
  items: { name: string; role: string }[];
}

export const PLAYER_INFO = {
  name: 'Harsh Singh Tomar',
  handle: 'hARSh2018-arch',
  guild: 'SRM Institute of Science and Technology, Kattankulathur',
  program: "B.Tech CSE (2025 – 2029)",
  cgpa: '9.67 / 10.0',
  school: 'Maharishi Vidhya Mandir School',
  location: 'Chennai, India',
  email: 'ht3322@srmist.edu.in',
  github: 'https://github.com/hARSh2018-arch',
  linkedin: 'https://linkedin.com/in/harsh-singh-tomar-04aa08370',
  leetcode: 'https://leetcode.com/u/harshsinghtomar/',
  hackerrank: 'https://www.hackerrank.com/profile/harshsinghtomar1',
  domains: [
    'AI & Machine Learning',
    'Quantum Computing',
    '3D Spatial Graphics',
    'Quant & Cybersecurity',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quantum-lab',
    title: 'Quantum Signal Intelligence Lab',
    domain: 'Quantum Computing',
    badge: 'Quantum + RF',
    accent: '#00F0FF',
    status: 'Active Build',
    description:
      'Interactive RF & quantum signal analysis workbench modeling homodyne/heterodyne demodulation, local oscillator drift, FFT spectra, and live 3D IQ constellations alongside Qiskit state histograms.',
    highlights: [
      'Real-time homodyne & heterodyne signal demodulation',
      'Qiskit quantum state histogram service over async FastAPI',
      'Three.js 3D IQ constellation & Web Audio probe',
    ],
    stack: ['Python', 'Qiskit', 'FastAPI', 'Three.js', 'Next.js'],
    repoUrl: 'https://github.com/hARSh2018-arch/Quantum-Signal-Intelligence-Lab',
  },
  {
    id: 'oceanvision',
    title: 'OceanVision (SIH26067)',
    domain: '3D Graphics',
    badge: '60 FPS WebGL',
    accent: '#38BDF8',
    status: 'SIH26067 · INCOIS',
    description:
      'High-throughput 4D spatiotemporal WebGL engine rendering oceanographic NetCDF tensors (Time × Depth × Lat × Lon) at 60 FPS using zero-GC BufferGeometry updates and direct .OBJ export.',
    highlights: [
      'Dual surface mesh (V=4,096 / F=7,938) & sonar point-cloud toggle',
      '72-hour temporal playback & Argo float telemetry inspection',
      'In-browser Wavefront .OBJ geometry serializer',
    ],
    stack: ['Three.js', 'WebGL', 'Python', 'NetCDF', 'NumPy'],
    blueprintUrl: 'https://github.com/The-Dream-Team-In/OceanNet',
  },
  {
    id: 'apex-ai',
    title: 'APEX AI — Race Strategy Engine',
    domain: 'AI & ML',
    badge: '19 Models · ONNX',
    accent: '#A855F7',
    status: 'Low-Latency ML',
    description:
      'Real-time F1 predictive telemetry engine modeling tyre degradation, pit-stop windows, and safety-car probabilities. Benchmarked 19 ML algorithms and compiled to ONNX Runtime for sub-second inference.',
    highlights: [
      '19 ML models benchmarked on FastF1 multi-sensor telemetry',
      'Sub-second ONNX Runtime inference served via FastAPI',
      'Live React strategy cockpit with degradation curves',
    ],
    stack: ['PyTorch', 'XGBoost', 'ONNX Runtime', 'FastAPI', 'React'],
  },
  {
    id: 'qrforge',
    title: 'QRForge — Production QR Studio',
    domain: 'Full-Stack & Vision',
    badge: 'Live on Vercel',
    accent: '#22C55E',
    status: 'Deployed',
    description:
      'Offline-first TypeScript & React 19 QR code studio built for GDG on Campus SRM — featuring instant previews, WCAG contrast auditing, custom logo watermarking, and high-res SVG/PNG export.',
    highlights: [
      'WCAG contrast checker & strict input validation',
      'Custom center logo watermarking without breaking scanability',
      'High-resolution SVG & PNG export pipeline',
    ],
    stack: ['TypeScript', 'React 19', 'Vite', 'WCAG A11y'],
    repoUrl: 'https://github.com/hARSh2018-arch/qrforge',
    liveUrl: 'https://qrforge-liard.vercel.app',
  },
  {
    id: 'acaentia',
    title: 'Acaentia — Academic Cockpit',
    domain: 'Full-Stack & Vision',
    badge: 'Full-Stack SaaS',
    accent: '#818CF8',
    status: 'Shipped',
    description:
      'Modular full-stack academic SaaS platform built with Next.js 14, Tailwind, Framer Motion, Chart.js, Express REST API, JWT auth, and PostgreSQL for attendance & GPA target prediction.',
    highlights: [
      'PostgreSQL migrations & JWT-protected Express API',
      'Interactive GPA/SGPA calculators & attendance forecasts',
    ],
    stack: ['Next.js 14', 'Express', 'PostgreSQL', 'Tailwind', 'JWT'],
    repoUrl: 'https://github.com/hARSh2018-arch/Acaentia',
  },
  {
    id: 'twin-ai',
    title: 'TWIN-AI — Hand Tracking Vision',
    domain: 'AI & ML',
    badge: 'Real-Time CV',
    accent: '#00F0FF',
    status: 'Prototype',
    description:
      'Real-time computer vision hand-tracking and spatial landmark pipeline built in Python and OpenCV for low-latency gesture recognition and interactive control experiments.',
    highlights: [
      'Low-latency landmark tracking pipeline in Python & OpenCV',
      'Modular spatial input hooks for interactive interfaces',
    ],
    stack: ['Python', 'OpenCV', 'Computer Vision'],
    repoUrl: 'https://github.com/hARSh2018-arch/TWIN-AI-',
  },
  {
    id: 'kisaan',
    title: 'KISAAN — Applied ML Agri Platform',
    domain: 'AI & ML',
    badge: 'AgriTech ML',
    accent: '#4ADE80',
    status: 'Concept & Spec',
    description:
      'Bilingual applied-ML agriculture platform designed to deliver soil classification, weather insights, and symbol-driven crop recommendations for farmers.',
    highlights: [
      'Bilingual menu-driven UX with accessible symbol outputs',
      'Multi-variable soil & crop recommendation design',
    ],
    stack: ['Python', 'Scikit-Learn', 'NumPy', 'Pandas'],
    repoUrl: 'https://github.com/hARSh2018-arch/KISAAN',
  },
  {
    id: 'quant-sec-rd',
    title: 'AQEE & SentinelCore (R&D Lab)',
    domain: 'Quantum Computing',
    badge: 'R&D Architecture',
    accent: '#F59E0B',
    status: 'In Development',
    description:
      'Upcoming research architectures in threat-reactive L2 order-book Market Toxicity execution (AQEE), adaptive cryptographic authentication (SentinelCore), and 3D Bloch Sphere qubit visualization.',
    highlights: [
      'AQEE: Async L2 order-book Market Toxicity scoring',
      'SentinelCore: Threat-reactive authentication pipeline',
    ],
    stack: ['Python', 'AsyncIO', 'Cryptography', 'Three.js'],
    repoUrl: 'https://github.com/hARSh2018-arch?tab=repositories',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI & Machine Learning',
    enchant: 'Efficiency V',
    color: '#00F0FF',
    items: [
      { name: 'PyTorch', role: 'Deep Learning' },
      { name: 'ONNX Runtime', role: 'Low-Latency Inference' },
      { name: 'XGBoost', role: 'Tabular Modeling' },
      { name: 'Scikit-Learn', role: 'Classical ML' },
      { name: 'OpenCV', role: 'Computer Vision' },
      { name: 'NumPy / SciPy', role: 'Scientific Computing' },
    ],
  },
  {
    category: 'Quantum Computing',
    enchant: 'Silk Touch',
    color: '#818CF8',
    items: [
      { name: 'Qiskit', role: 'Quantum Circuits' },
      { name: 'State Histograms', role: 'Simulation Pipelines' },
      { name: 'Bloch Sphere Viz', role: 'Amplitude Mapping' },
      { name: 'RF / IQ Signals', role: 'Demodulation & FFT' },
    ],
  },
  {
    category: '3D Graphics & Web',
    enchant: 'Unbreaking III',
    color: '#38BDF8',
    items: [
      { name: 'Three.js / WebGL', role: '60 FPS Rendering' },
      { name: 'BufferGeometry', role: 'Zero-GC Meshes' },
      { name: 'NetCDF Tensors', role: '4D Spatial Data' },
      { name: 'React / Next.js', role: 'Frontend Systems' },
      { name: 'FastAPI', role: 'Async Python APIs' },
    ],
  },
  {
    category: 'Languages & Infra',
    enchant: 'Sharpness V',
    color: '#22C55E',
    items: [
      { name: 'Python', role: 'AI / Quant / API' },
      { name: 'C++ / C', role: 'Systems & DSA' },
      { name: 'TypeScript / JS', role: 'Full-Stack Web' },
      { name: 'Java & SQL', role: 'OOP & Databases' },
      { name: 'Linux / Docker / Git', role: 'Dev Environment' },
    ],
  },
];

export const ADVANCEMENTS: AdvancementItem[] = [
  {
    id: 'ideal-student',
    tag: 'ADVANCEMENT MADE! · SRM IST',
    title: 'Ideal Student Award',
    detail: 'Top 1% Academic Standing (CGPA 9.67 / 10.0) & Technical Leadership',
    color: '#FACC15',
    icon: 'apple',
  },
  {
    id: 'semiconductor',
    tag: 'ADVANCEMENT MADE! · SRM IST',
    title: '1st Place — Semiconductor Physics Competition',
    detail: 'Engineered an automated smart traffic density controller with optical feedback',
    color: '#00F0FF',
    icon: 'redstone',
  },
  {
    id: 'robotics',
    tag: 'ADVANCEMENT MADE! · SCHOOL',
    title: 'International Robotics Competition',
    detail: 'Represented Maharishi Vidhya Mandir School in autonomous robotics & telemetry',
    color: '#22C55E',
    icon: 'robot',
  },
  {
    id: 'adobe',
    tag: 'CHALLENGE COMPLETE! · 2026',
    title: 'Adobe University Hackathon — Round 2',
    detail: 'Advanced through algorithmic problem-solving & system architecture rounds',
    color: '#A855F7',
    icon: 'sword',
  },
];
