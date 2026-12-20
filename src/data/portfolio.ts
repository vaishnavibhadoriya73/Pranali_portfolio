export const RESUME_PDF_URL = '/assets/aistudio/Pranali_fande_e78240ac.pdf';
export const RESUME_DOWNLOAD_NAME = 'Pranali_Fande_Resume.pdf';

export const PROFILE = {
  fullName: 'PRANALI FANDE',
  displayName: 'Pranali Fande',
  greeting: "HELLO, I'M",
  headline: 'Beyond The Data. Into Intelligence.',
  tagline: 'Data Science Engineering Student | Aspiring AI/ML Engineer | Exploring Generative AI',
  objective:
    'Third-year B.Tech Data Science student (CGPA 8.45/10) seeking an internship or entry-level opportunity in Data Analytics, Data Science, Machine Learning, or AI Engineering to apply skills in Python, SQL, Power BI, and Generative AI toward building data-driven and AI-powered solutions.',
  aboutBio:
    'I am a Data Science Engineering student passionate about Artificial Intelligence, Machine Learning and Generative AI. I enjoy exploring how data and intelligent technologies can solve real-world problems. I am continuously developing my technical skills through projects, internships and hands-on learning.',
  email: 'pranalifande2022@jdcoem.ac.in',
  phone: '+91 83290 19930',
  phoneHref: '+918329019930',
  linkedin: 'https://www.linkedin.com/in/pranali-fande-0676223a6/',
  linkedinLabel: 'linkedin.com/in/pranali-fande-0676223a6',
  github: 'https://github.com/pranalifande2022-glitch',
  githubLabel: 'github.com/pranalifande2022-glitch',
};

export interface AboutCardItem {
  label: string;
  value: string;
  detail?: string;
}

export const ABOUT_INFO_CARDS: AboutCardItem[] = [
  {
    label: 'Degree',
    value: 'B.Tech in Data Science',
  },
  {
    label: 'College',
    value: 'J D College of Engineering and Management, Nagpur',
  },
  {
    label: 'Graduation',
    value: '2028',
    detail: 'Expected April 2028',
  },
  {
    label: 'CGPA',
    value: '8.45 / 10',
  },
  {
    label: 'Focus Areas',
    value: 'AI/ML, Data Science, Generative AI',
  },
];

export const EDUCATION_HISTORY = [
  {
    institution: 'J D College of Engineering and Management, Nagpur, Maharashtra',
    qualification: 'Bachelor of Technology (B.Tech) in Data Science',
    period: 'Expected Graduation: April 2028',
    score: 'CGPA: 8.45 / 10.0',
  },
  {
    institution: 'Nanaji Jhoshi Junior College, Shahapur, Maharashtra',
    qualification: 'Class XII',
    period: 'Higher Secondary',
    score: 'Percentage: 65.70%',
  },
  {
    institution: 'Z.P Gandhi Vidyalaya, Lakhani, Maharashtra',
    qualification: 'Class X',
    period: 'Secondary School',
    score: 'Percentage: 78.20%',
  },
];

export type SkillCategoryId =
  | 'all'
  | 'programming'
  | 'data-science'
  | 'data-analytics'
  | 'database'
  | 'ai-development';

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages and structured software design foundations.',
    skills: ['Python', 'C', 'C++', 'OOP'],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    description: 'Data manipulation, numerical computing, and exploratory plotting.',
    skills: ['Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Translating datasets into clear dashboards and visual insights.',
    skills: ['Advanced Excel', 'Power BI', 'Tableau', 'Data Visualization'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational storage, querying, and structured record management.',
    skills: ['SQL', 'MySQL'],
  },
  {
    id: 'ai-development',
    title: 'AI & Development',
    description: 'Intelligent applications spanning machine learning models and web APIs.',
    skills: ['Machine Learning', 'Generative AI', 'Flask', 'FastAPI', 'React', 'TypeScript'],
  },
];

export type ProjectVisualId = 'farmer' | 'resume' | 'hospital' | 'payroll';

export interface ProjectItem {
  id: ProjectVisualId;
  index: string;
  title: string;
  category: string;
  role?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  repoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'farmer',
    index: '01',
    title: 'AI Smart Farmer Assistant',
    category: 'AI/ML · Generative AI',
    role: 'Team Leader — KisanAI Smart Farmer Assistant',
    description:
      'An AI-powered agricultural assistant designed to support farmers through crop disease and pest detection, Gemini AI image analysis, multilingual assistance, weather information and context-aware agricultural guidance.',
    highlights: [
      'Helps farmers identify crop diseases and pests through image-based detection and intelligent recommendations.',
      'Integrated Gemini AI for image analysis, disease identification, and context-aware agricultural guidance.',
      'Designed features for weather updates, multilingual assistance, voice interaction, crop management, and government agricultural schemes.',
    ],
    technologies: [
      'Python',
      'React',
      'TypeScript',
      'Gemini API',
      'Machine Learning',
      'Firebase',
      'Tailwind CSS',
    ],
  },
  {
    id: 'resume',
    index: '02',
    title: 'AI-Driven Resume Screening and Candidate Shortlisting',
    category: 'Machine Learning',
    description:
      'A project focused on automating resume screening and candidate shortlisting using machine learning concepts.',
    highlights: [
      'Developed an AI-based system to automate resume screening and candidate shortlisting.',
      'Applied machine learning concepts to analyze candidate profiles and support recruitment decisions.',
    ],
    technologies: ['Machine Learning'],
  },
  {
    id: 'hospital',
    index: '03',
    title: 'Hospital Voice Agent',
    category: 'Voice AI · NLP',
    description:
      'An AI-based voice assistant designed to support patient interactions using speech-to-text, text-to-speech, NLP and language model APIs.',
    highlights: [
      'Implemented speech-to-text and text-to-speech capabilities for natural voice-based conversations.',
      'Aimed to reduce repetitive administrative tasks and improve patient communication through voice automation.',
    ],
    technologies: ['Python', 'FastAPI', 'NLP', 'LLM API', 'Speech Recognition', 'Text-to-Speech'],
  },
  {
    id: 'payroll',
    index: '04',
    title: 'Payroll Management System',
    category: 'Database · Backend',
    description:
      'A system for managing employee salary information, attendance records, salary slips and monthly reports.',
    highlights: [
      'Developed a system to manage employee salary information, attendance records, and records.',
      'Used Python and MySQL for data storage and processing, generating salary slips and monthly reports.',
    ],
    technologies: ['Python', 'MySQL'],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  mode: string;
  summary: string;
  points: string[];
  icon: 'analytics' | 'prompt' | 'college';
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm',
    role: 'IBM Data Analytics Virtual Internship',
    organization: 'IBM',
    mode: 'Virtual',
    summary:
      'Practical exposure to data analytics workflows, structured analysis, and data-driven problem solving.',
    points: [
      'Gained practical exposure to data analytics concepts and data-driven problem-solving.',
      'Worked through data analysis workflows and analytical tools.',
    ],
    icon: 'analytics',
  },
  {
    id: 'eduskills-prompt',
    role: 'EduSkills AI Prompt Engineering Virtual Internship',
    organization: 'EduSkills',
    mode: 'Virtual',
    summary:
      'Explored prompt design strategies and real-world applications of Generative AI models.',
    points: [
      'Learned prompt engineering techniques for interacting effectively with AI models.',
      'Explored prompt design, optimization, and applications of Generative AI.',
    ],
    icon: 'prompt',
  },
  {
    id: 'jd-college',
    role: 'JD College Data Analytics Internship',
    organization: 'J D College of Engineering and Management, Nagpur',
    mode: 'In-house',
    summary:
      'Hands-on college-based industrial training focused on core data analytics concepts and problem solving.',
    points: [
      'Gained hands-on experience in data analytics through college-based internship activities.',
      'Worked on data analysis concepts and analytical problem-solving.',
    ],
    icon: 'college',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  type: 'Certification' | 'Workshop';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'IBM Data Analytics',
    issuer: 'IBM',
    type: 'Certification',
  },
  {
    title: 'Cisco Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    type: 'Certification',
  },
  {
    title: 'Cisco Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    type: 'Certification',
  },
  {
    title: 'Siemens Data Science Master',
    issuer: 'EduSkills Cohort 14',
    type: 'Certification',
  },
  {
    title: 'Python Full Stack Developer',
    issuer: 'EduSkills Cohort 15',
    type: 'Certification',
  },
  {
    title: 'Data Analytics with Python & Power BI',
    issuer: 'EduSkills',
    type: 'Certification',
  },
  {
    title: 'Human Computer Interaction',
    issuer: 'NPTEL',
    type: 'Certification',
  },
  {
    title: 'Machine Learning',
    issuer: 'L&T',
    type: 'Certification',
  },
  {
    title: 'Python Programming',
    issuer: 'Udemy',
    type: 'Certification',
  },
  {
    title: 'Data Science Workshop',
    issuer: 'Siemens (Participant)',
    type: 'Workshop',
  },
];

export interface AchievementItem {
  title: string;
  organization: string;
  description: string;
  kind: 'Leadership' | 'Hackathon';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Team Leader – KisanAI Smart Farmer Assistant',
    organization: 'Academic AI/ML Project',
    description:
      'Led a team in developing an AI-powered smart farming solution for early detection and management of crop diseases and pest infections.',
    kind: 'Leadership',
  },
  {
    title: 'Hackathon Participant',
    organization: 'JD College of Engineering and Management, Nagpur',
    description: 'Collaborated with a team on innovative problem-solving.',
    kind: 'Hackathon',
  },
  {
    title: 'Hackathon Participant',
    organization: 'G.H. Raisoni College of Engineering and Management',
    description: 'Gained teamwork and practical problem-solving experience.',
    kind: 'Hackathon',
  },
  {
    title: 'Hackathon Participant',
    organization: 'KDK College of Engineering, Nagpur',
    description: 'Worked on innovation and technical project development.',
    kind: 'Hackathon',
  },
];
