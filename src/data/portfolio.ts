export const resumePath = '/assets/Nimisha-Sonare-Resume.pdf'
export const portraitPath = '/assets/profile.jpg'
export const designPortfolioPlaceholder = '[Design portfolio URL to be provided]'
export const professionalEmail = 'nimishasonare@gmail.com'

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/nimi-codes-26',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nimisha-sonare/',
  },
  {
    label: 'Portfolio',
    href: 'https://nimi-codes-26.github.io',
  },
] as const

export const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
] as const

export const experience = [
  {
    role: 'Google Student Ambassador 2026',
    organization: 'Google',
    period: 'April to December 2026',
    distinction: 'Ranked in the national Top 10 among 10,000+ ambassadors',
    description: 'Drove student technology engagement.',
  },
  {
    role: 'Head of Design',
    organization: 'Código Maestro',
    period: 'March 2026 to Present',
    description: 'Lead design direction and creative execution across digital projects.',
  },
  {
    role: 'Designer',
    organization: 'ChildrenWhoCode',
    period: 'November 2026 to Present',
    description: 'Developed brand assets and structured visual documentation.',
  },
  {
    role: 'Associate Lead, Design',
    organization: 'Dean Career Cloud, Bennett University',
    period: 'June 2026 to Present',
    description: 'Lead design initiatives and coordinate creative workflows.',
  },
  {
    role: 'Coordinator Head (North)',
    organization: 'Hacknfinity',
    period: 'May to August 2026',
    description:
      'Previously served as Head of the Media Department and Head of Coordinators.',
  },
  {
    role: 'Brand Development and Social Media Intern',
    organization: 'Arctis Digital',
    period: 'March to May 2026',
    description:
      'Contributed to brand development initiatives and managed social media activities.',
  },
  {
    role: 'Core Member',
    organization: 'Google Developer Groups and Alan Turing Club, Bennett University',
    period: 'August 2025 to May 2026',
  },
] as const

export type Project = {
  name: string
  title: string
  period: string
  number: string
  accent: string
  category: string
  technologies: readonly string[]
  description: string
  visualNodes: readonly string[]
}

export const projects: readonly Project[] = [
  {
    name: 'SkillLens AI',
    title: 'Student Skill Gap Analysis Platform',
    period: 'November to December 2026',
    number: '01',
    accent: 'violet',
    category: 'Applied machine learning',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'FastAPI',
      'React',
      'Vite',
      'Joblib',
    ],
    description:
      'Built a complete platform using a dataset with 100,000 records and 26 features, selecting seven attributes for student profiling. Applied K-Means to define four skill categories and Random Forest to classify new profiles, with four other models benchmarked. Served the system through FastAPI to a React frontend with career alignment and prioritised skills gap recommendations.',
    visualNodes: ['100K records', '4 skill groups', 'Career alignment'],
  },
  {
    name: 'ExceptionOS',
    title: 'Evidence-Aware Invoice Decision Engine',
    period: 'October to November 2026',
    number: '02',
    accent: 'amber',
    category: 'Decision systems',
    technologies: ['Python', 'FastAPI', 'Pydantic', 'Pandas', 'NumPy', 'Pytest'],
    description:
      'Developed a deterministic engine that checks invoices against purchase orders, receipts, vendor history, and policy. Implemented five explainable outcomes: Auto-Clear, Review, Escalate, Hold, and Abstain for missing or conflicting evidence. Validated on a synthetic 1,000-invoice benchmark covering 13 exception scenarios, with 97 passing tests.',
    visualNodes: ['Invoice', 'Evidence checks', '5 outcomes'],
  },
  {
    name: 'EventMate AI',
    title: 'AI-Integrated Event Management System',
    period: 'April 2026',
    number: '03',
    accent: 'cyan',
    category: 'Full stack product',
    technologies: [
      'Full stack development',
      'Authentication',
      'CRUD operations',
      'AI integration',
    ],
    description:
      'Developed event creation, scheduling, venue management, session booking, and dashboard features. Implemented email and Google sign-in, interactive calendars, and an AI assistant for event recommendations.',
    visualNodes: ['Create event', 'Book a session', 'AI recommendations'],
  },
  {
    name: 'Privacy-Aware Perception Agent',
    title: 'Browser Privacy System',
    period: 'September to October 2026',
    number: '04',
    accent: 'rose',
    category: 'Privacy engineering',
    technologies: ['TypeScript', 'Chrome Manifest V3', 'Node.js', 'Python', 'FastAPI'],
    description:
      'Contributed to the frontend and Chrome extension of a system that prevents sensitive data leaking to AI agents. Adapted the UI to Content Security Policy rules and helped integrate it with the detection and redaction workflow.',
    visualNodes: ['Sensitive input', 'Detection', 'Redaction'],
  },
  {
    name: 'AdiShakti',
    title: "Women's Safety & SOS Alert App",
    period: 'June to July 2026',
    number: '05',
    accent: 'lime',
    category: 'Mobile application',
    technologies: [
      'React Native',
      'JavaScript',
      'Firebase Authentication',
      'Cloud Firestore',
      'Google Maps API',
      'Gemini API',
    ],
    description:
      'Independently designed and built a mobile app with emergency SOS, route display, and live location sharing. Integrated Gemini API to assess contextual risk and Firebase for login and emergency contact management.',
    visualNodes: ['SOS alert', 'Live location', 'Contextual risk'],
  },
]

export const skillGroups = [
  {
    label: 'Languages',
    skills: ['Python', 'C++'],
  },
  {
    label: 'Frameworks and data',
    skills: ['React', 'React Native', 'FastAPI', 'Node.js', 'Vite', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    label: 'AI and APIs',
    skills: ['Generative AI', 'Prompt Engineering', 'Gemini API', 'Google Maps API', 'REST APIs'],
  },
  {
    label: 'Tools and foundations',
    skills: [
      'Firebase',
      'Chrome Extensions',
      'Data Structures and Algorithms',
      'DBMS',
      'Git',
      'GitHub',
      'UI/UX Design',
      'Figma',
    ],
  },
] as const

export const tickerSkills = [
  'Python',
  'C++',
  'JavaScript',
  'TypeScript',
  'React',
  'React Native',
  'FastAPI',
  'Node.js',
  'Vite',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Generative AI',
  'Gemini API',
  'Google Maps API',
  'Firebase',
  'Git',
  'GitHub',
  'UI/UX Design',
  'Figma',
] as const

export const credentials = [
  {
    name: 'Technology Job Simulation',
    organization: 'Deloitte (Virtual)',
    period: 'January 2026',
  },
  {
    name: 'Data Structures and Algorithms with C++',
    organization: 'Saylor University',
    period: 'November 2026',
  },
  {
    name: 'Generative AI and Prompt Engineering',
    organization: 'Google for Developers',
    period: 'August 2026',
  },
  {
    name: 'UI/UX Design',
    organization: 'SkillUP',
    period: 'July 2026',
  },
] as const

export const achievements = [
  {
    name: 'Google Student Ambassador 2026',
    detail: 'National Top 10 among 10,000+ ambassadors',
    period: '2026',
  },
  {
    name: 'Published Author',
    detail: 'Notion Press',
    period: 'October 2023',
  },
] as const
