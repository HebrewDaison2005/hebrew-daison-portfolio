export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'gamepad' | 'code' | 'globe' | 'brain';
  summary: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  type: string;
  engine: string;
  status: string;
  summary: string;
  detailedDescription: string;
  technologies: string[];
  features: string[];
  githubUrl: string | null;
  placeholderLabel: string;
  visualVariant: 'metroidvania' | 'armory' | 'platformer';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  statusNote: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  focus: string;
}

export interface CertificationPlaceholder {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  isPlaceholder: boolean;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROFILE = {
  fullName: 'Hebrew Daison A',
  initials: 'HD',
  roleLine: 'Game Developer | Unity Developer | AI & ML Student',
  extendedTitle: 'Game Developer | Unity Developer | AI & ML Engineering Student',
  heroTagline:
    'Building immersive game experiences and developing creative interactive applications.',
  aboutSummary:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with a strong interest in game development, Unity, interactive experiences, and software development.',
  interests: [
    'Game development and player-centered mechanics',
    'Unity Engine and C# scripting',
    '2D game development, level tilemaps, and animation',
    'Interactive applications and game UI systems',
    'Artificial Intelligence and Machine Learning fundamentals',
    'Continuous technical learning through hands-on projects',
  ],
  githubUsername: 'HebrewDaison2005',
  githubUrl: 'https://github.com/HebrewDaison2005',
  linkedinUrl: 'https://linkedin.com/in/hebrew-daison-0597a9335',
  email: 'hebrewa162005@gmail.com' as string | null,
  resumePath: null as string | null,
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'game-dev',
    title: 'Game Development',
    iconName: 'gamepad',
    summary: 'Core Unity workflows for 2D gameplay, animations, tilemaps, and UI systems.',
    skills: [
      'Unity Engine',
      'C#',
      '2D Game Development',
      'Animator',
      'Tilemap',
      'UI Development',
      'Game Mechanics',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'code',
    summary: 'Languages used across game scripting, problem solving, and web interfaces.',
    skills: ['C#', 'Python', 'JavaScript'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    iconName: 'globe',
    summary: 'Front-end foundations and component-driven interfaces.',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconName: 'brain',
    summary: 'Academic specialization in artificial intelligence and foundational ML concepts.',
    skills: ['Artificial Intelligence', 'Machine Learning fundamentals'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-night',
    number: '01',
    title: 'THE NIGHT',
    type: '2D Metroidvania Game',
    engine: 'Unity',
    status: 'In Development',
    summary:
      'An original dark fantasy 2D Metroidvania game featuring an ancient forest environment, exploration, player abilities, enemies, combat, and interconnected areas.',
    detailedDescription:
      'THE NIGHT is an original dark fantasy 2D Metroidvania project built in Unity. Designed around exploration through an ancient forest and interconnected zones, the project focuses on core player traversal, combat mechanics, enemy behaviors, and supporting game systems. It is currently an active work-in-progress project rather than a published release.',
    technologies: ['Unity', 'C#', '2D Tilemap', 'Animator', 'Unity UI'],
    features: [
      'Player movement',
      'Jump and Dash',
      'Combat system',
      'Enemy AI',
      'Forest environment',
      'Dialogue system',
      'Inventory and shop systems',
      'Interaction system',
    ],
    githubUrl: null,
    placeholderLabel: 'Gameplay Screenshot Placeholder — Add Unity capture when ready',
    visualVariant: 'metroidvania',
  },
  {
    id: 'survivors-armory',
    number: '02',
    title: "SURVIVOR'S ARMORY",
    type: '3D Zombie Survival Game UI Project',
    engine: 'Unity',
    status: 'UI Prototype / In Development',
    summary:
      'A survival game interface project focused on professional game UI, inventory, shop, pause menu, loading screens, and interactive UI systems.',
    detailedDescription:
      "SURVIVOR'S ARMORY is a Unity UI-focused survival game project centered on clean player interfaces and interactive menu flows. The scope emphasizes responsive inventory management, in-game shop navigation, pause menus, and loading screen transitions. Currently in prototype development.",
    technologies: ['Unity', 'C#', 'UI Development', 'Interactive UI Systems'],
    features: [
      'Game UI architecture',
      'Inventory interface',
      'Shop screen layout',
      'Pause menu flow',
      'Loading screens',
      'Interactive UI navigation',
    ],
    githubUrl: null,
    placeholderLabel: 'UI Screenshot Placeholder — Add Unity Canvas capture when ready',
    visualVariant: 'armory',
  },
  {
    id: 'mario-style-platformer',
    number: '03',
    title: '2D MARIO-STYLE PLATFORMER',
    type: '2D Platformer Learning Project',
    engine: 'Unity',
    status: 'Learning Project',
    summary:
      'A beginner-level 2D platformer project demonstrating basic player movement, jumping, platforms, and game mechanics.',
    detailedDescription:
      'A foundational 2D platformer learning project developed in Unity to practice core 2D physics, ground detection, player movement, jumping feel, and platform level layout.',
    technologies: ['Unity', 'C#', '2D Physics', 'Tilemap'],
    features: [
      'Basic player movement',
      'Jumping mechanics',
      'Platform collisions',
      'Core 2D game mechanics',
    ],
    githubUrl: null,
    placeholderLabel: 'Level Screenshot Placeholder — Add 2D platformer capture when ready',
    visualVariant: 'platformer',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'revolution-games',
    role: 'Game Development Intern',
    organization: 'Revolution Games',
    statusNote: 'Verified Internship Role',
    highlights: [
      'Completed an internship in game development at Revolution Games.',
      'Timeline dates and detailed project responsibilities are intentionally omitted until verified.',
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.E. Computer Science and Engineering (AI & ML)',
  institution: 'DMI College of Engineering',
  duration: '2023–2027',
  focus:
    'Undergraduate degree program specializing in Artificial Intelligence and Machine Learning alongside software engineering and game development interests.',
};

export const CERTIFICATIONS: CertificationPlaceholder[] = [
  {
    id: 'cert-1',
    title: 'Certificate Title Placeholder 01',
    issuer: 'Issuing Organization (Pending)',
    date: 'Date (Pending)',
    credentialUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'cert-2',
    title: 'Certificate Title Placeholder 02',
    issuer: 'Issuing Organization (Pending)',
    date: 'Date (Pending)',
    credentialUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'cert-3',
    title: 'Certificate Title Placeholder 03',
    issuer: 'Issuing Organization (Pending)',
    date: 'Date (Pending)',
    credentialUrl: null,
    isPlaceholder: true,
  },
];
