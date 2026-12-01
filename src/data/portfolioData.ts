export type PageKey =
  | 'home'
  | 'work'
  | 'about'
  | 'skills'
  | 'achievements'
  | 'certifications'
  | 'process'
  | 'insights';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'AI & ML';
  shortStack: string;
  image: string;
  imageAlt: string;
  darkSurface?: boolean;
  overview: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'fullstack' | 'backend' | 'java' | 'aiml';
}

export interface PhilosophySlide {
  id: string;
  quote: string;
  label: string;
  sublabel: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  deliverables: string[];
  iconKey: 'discover' | 'define' | 'design' | 'develop' | 'deliver';
}

export interface TechItem {
  name: string;
  group: 'Languages' | 'Frontend & Mobile' | 'Backend & APIs' | 'Databases' | 'DevOps & CI/CD';
  usage: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  topic: string;
  summary: string;
  readTime: string;
  keyTakeaways: string[];
  body: string[];
}

export interface CredentialItem {
  id: string;
  kind: 'achievement' | 'certification';
  category: 'Hackathons' | 'Coding Competition' | 'Workshops' | 'Certification';
  title: string;
  subtitle?: string;
  issuer: string;
  platform?: string;
  date: string;
  location?: string;
  certificateType: string;
  highlightBadge?: string;
  details: { label: string; value: string }[];
  verificationCode?: string;
  secondaryCode?: { label: string; value: string };
  verificationUrl?: string;
  pdfUrl: string;
  fileName: string;
}

export const PROFILE = {
  firstName: 'NIRMAL',
  lastName: 'S',
  fullName: 'Nirmal S',
  role: 'FULL STACK DEVELOPER & SOFTWARE ENGINEERING ENTHUSIAST',
  tagline: 'Learning With Purpose. Building With Impact.',
  bio: 'Passionate about crafting reliable full-stack applications, clean backend architectures, and practical AI-driven systems that solve meaningful real-world problems.',
  education: 'BE Computer Science and Engineering',
  degreeShort: 'B.E. CSE',
  college: 'Sri Shakthi Institute of Engineering and Technology',
  locationShort: 'Coimbatore, India',
  locationFull: 'Coimbatore, Tamil Nadu, India',
  email: 'nirmalsundaram5498@gmail.com',
  github: 'https://github.com/SNirmal5498',
  linkedin: 'https://www.linkedin.com/in/nirmals15/',
  leetcode: 'https://leetcode.com/u/Nirmal_5498/',
  portrait: '/assets/nirmal-cutout.png',
  portraitAvatar: '/assets/aistudio/image_87b2a4eb.png',
  processHandVisual: '/src/assets/images/process_robotic_hand_1796108445519.jpg',
  contactVisual: '/src/assets/images/contact_3d_blocks_1796101951685.jpg',
};

export const NAV_LINKS: { label: string; href: string; id: PageKey }[] = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'WORK', href: '#work', id: 'work' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'ACHIEVEMENTS', href: '#achievements', id: 'achievements' },
  { label: 'CERTIFICATIONS', href: '#certifications', id: 'certifications' },
  { label: 'PROCESS', href: '#process', id: 'process' },
  { label: 'INSIGHTS', href: '#insights', id: 'insights' },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'medibridge',
    title: 'MEDIBRIDGE',
    subtitle: 'Multilingual Medicine Platform',
    category: 'Full Stack',
    shortStack: 'Multilingual Web Platform · React & Node.js',
    image: '/src/assets/images/project_medibridge_1796101947615.jpg',
    imageAlt: 'MediBridge multilingual medicine platform interface mockup',
    overview:
      'A multilingual healthcare and medicine access platform designed to bridge language barriers in understanding prescriptions, dosage instructions, and local pharmacy availability.',
    highlights: [
      'Structured medicine catalog with multi-language accessibility for clearer patient comprehension.',
      'Clean RESTful backend services built for fast medicine lookup and availability tracking.',
      'Responsive, accessible frontend interface tailored for everyday users across devices.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SNirmal5498',
  },
  {
    id: 'localhub',
    title: 'LOCALHUB',
    subtitle: 'Local Business Digital Platform',
    category: 'Full Stack',
    shortStack: 'Business Directory · Full Stack Web App',
    image: '/src/assets/images/project_localhub_1796101948913.jpg',
    imageAlt: 'LocalHub local business digital platform web showcase',
    overview:
      'A community-centered digital storefront and discovery platform empowering neighborhood businesses to establish an organized online presence and connect directly with local customers.',
    highlights: [
      'Searchable storefront directory with category filtering and structured business profiles.',
      'Scalable relational database modeling for listings, service categories, and inquiries.',
      'Clean editorial layout focused on readability, speed, and mobile usability.',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SNirmal5498',
  },
  {
    id: 'oceanpredict',
    title: 'OCEANPREDICT',
    subtitle: 'AI-Powered Ocean Data Analysis',
    category: 'AI & ML',
    shortStack: 'Oceanographic Analytics · Python & ML',
    image: '/src/assets/images/project_oceanpredict_1796101951024.jpg',
    imageAlt: 'OceanPredict dark-mode AI oceanographic data analytics dashboard',
    darkSurface: true,
    overview:
      'An AI-powered oceanographic data analysis platform leveraging machine learning models to interpret marine datasets, forecast environmental trends, and present visual insights clearly.',
    highlights: [
      'End-to-end Python data preprocessing and predictive modeling workflow for marine metrics.',
      'Interactive analytics dashboard for inspecting wave trends and sea surface temperature patterns.',
      'Modular API architecture separating model inference from frontend visualization.',
    ],
    technologies: ['Python', 'Machine Learning', 'React', 'REST APIs', 'Docker'],
    githubUrl: 'https://github.com/SNirmal5498',
  },
  {
    id: 'cloudthreatdetection',
    title: 'CLOUDTHREATDETECTION',
    subtitle: 'ML-Based Threat Detection',
    category: 'AI & ML',
    shortStack: 'Cloud Security · Python & Machine Learning',
    image: '/src/assets/images/project_cloudthreat_1796101951647.jpg',
    imageAlt: 'CloudThreatDetection machine learning anomaly monitoring interface',
    overview:
      'A machine learning-based cloud security analytics system built to identify anomalous traffic patterns, classify suspicious events, and surface actionable security alerts in cloud environments.',
    highlights: [
      'Supervised and anomaly-detection ML pipelines engineered for cloud telemetry inspection.',
      'Clear threat classification views highlighting unusual traffic spikes and node behavior.',
      'Containerized workflow supporting reproducible testing and streamlined deployment.',
    ],
    technologies: ['Python', 'Machine Learning', 'Java', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/SNirmal5498',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'FULL STACK DEVELOPMENT',
    description:
      'Building end-to-end responsive web applications with React, Tailwind CSS, and modern JavaScript.',
    iconKey: 'fullstack',
  },
  {
    id: 'backend',
    title: 'BACKEND DEVELOPMENT',
    description:
      'Designing structured APIs and data layers with Node.js, Express.js, Spring Boot, MongoDB, and PostgreSQL.',
    iconKey: 'backend',
  },
  {
    id: 'java',
    title: 'JAVA & SOFTWARE ENGINEERING',
    description:
      'Applying object-oriented design, clean architecture, Git workflows, Docker, and CI/CD automation.',
    iconKey: 'java',
  },
  {
    id: 'aiml',
    title: 'AI & MACHINE LEARNING',
    description:
      'Developing Python-based machine learning solutions for predictive analytics and intelligent detection.',
    iconKey: 'aiml',
  },
];

export const TECHNOLOGIES: TechItem[] = [
  { name: 'Java', group: 'Languages', usage: 'Object-oriented backend services, DSA, and Spring Boot engineering.' },
  { name: 'JavaScript', group: 'Languages', usage: 'Interactive full-stack web applications across browser and server.' },
  { name: 'Python', group: 'Languages', usage: 'Machine learning pipelines, data preprocessing, and analytics.' },
  { name: 'React', group: 'Frontend & Mobile', usage: 'Component-driven single-page interfaces and responsive UI architecture.' },
  { name: 'HTML', group: 'Frontend & Mobile', usage: 'Semantic, accessible document structure for modern web standards.' },
  { name: 'CSS', group: 'Frontend & Mobile', usage: 'Precision layout geometry, responsive grids, and visual refinement.' },
  { name: 'Tailwind CSS', group: 'Frontend & Mobile', usage: 'Maintainable utility-first design systems and theme parity.' },
  { name: 'Flutter', group: 'Frontend & Mobile', usage: 'Cross-platform mobile application interfaces from a unified codebase.' },
  { name: 'Node.js', group: 'Backend & APIs', usage: 'Event-driven server runtimes for fast full-stack web services.' },
  { name: 'Express.js', group: 'Backend & APIs', usage: 'Structured REST APIs, middleware routing, and request validation.' },
  { name: 'Spring Boot', group: 'Backend & APIs', usage: 'Production-structured Java microservices and enterprise REST backends.' },
  { name: 'MongoDB', group: 'Databases', usage: 'Flexible document persistence for catalog and rapid-iteration data.' },
  { name: 'PostgreSQL', group: 'Databases', usage: 'Relational schema integrity, structured queries, and transactional reliability.' },
  { name: 'Docker', group: 'DevOps & CI/CD', usage: 'Reproducible containerized environments across local and cloud setups.' },
  { name: 'Git', group: 'DevOps & CI/CD', usage: 'Clean branching discipline, incremental commits, and code history.' },
  { name: 'GitHub', group: 'DevOps & CI/CD', usage: 'Collaborative repositories, pull requests, and issue tracking.' },
  { name: 'Jenkins', group: 'DevOps & CI/CD', usage: 'Automated build and verification pipelines for software delivery.' },
  { name: 'GitHub Actions', group: 'DevOps & CI/CD', usage: 'Continuous integration workflows triggered directly on repository events.' },
];

export const ACHIEVEMENTS: CredentialItem[] = [
  {
    id: 'tcs-codevita-s13',
    kind: 'achievement',
    category: 'Coding Competition',
    title: 'TCS CodeVita Season 13',
    subtitle: 'Global Rank 11,481 · Competitive Programming',
    issuer: 'Tata Consultancy Services (TCS)',
    date: 'Season 13',
    certificateType: 'Rank Certificate',
    highlightBadge: 'Global Rank 11,481',
    details: [
      { label: 'Organizer', value: 'Tata Consultancy Services (TCS)' },
      { label: 'Global Rank', value: '11,481' },
      { label: 'Issued To', value: 'Nirmal S' },
      { label: 'Credential', value: 'Rank Certificate' },
    ],
    pdfUrl: '/assets/aistudio/TCS_CodeVita_Season13_nirmal_5498_6cf9a81b.pdf',
    fileName: 'TCS_CodeVita_Season13_Nirmal_S.pdf',
  },
  {
    id: 'adobe-university-hackathon',
    kind: 'achievement',
    category: 'Hackathons',
    title: 'Adobe University Hackathon',
    subtitle: 'National University Hackathon · Unstop',
    issuer: 'Adobe',
    platform: 'Unstop',
    date: '9 August 2026',
    location: 'Coimbatore, Tamil Nadu',
    certificateType: 'Certificate of Participation',
    details: [
      { label: 'Organizer', value: 'Adobe' },
      { label: 'Platform', value: 'Unstop' },
      { label: 'Date', value: '9 August 2026' },
      { label: 'Institution', value: 'Sri Shakthi Institute of Engineering and Technology, Coimbatore' },
    ],
    pdfUrl: '/assets/aistudio/AdobeHackathon_698ca277.pdf',
    fileName: 'Adobe_University_Hackathon_Nirmal_S.pdf',
  },
  {
    id: 'odoo-sns-hackathon',
    kind: 'achievement',
    category: 'Hackathons',
    title: "Odoo x SNS Coimbatore Hiring Hackathon '26",
    subtitle: 'Hiring Hackathon · Unstop',
    issuer: 'SNS College of Technology (SNSCT)',
    platform: 'Unstop',
    date: '2026',
    location: 'Coimbatore, Tamil Nadu',
    certificateType: 'Certificate of Participation',
    details: [
      { label: 'Organizer', value: 'SNS College of Technology (SNSCT)' },
      { label: 'Platform', value: 'Unstop' },
      { label: 'Location', value: 'Coimbatore, Tamil Nadu' },
      { label: 'Credential', value: 'Certificate of Participation' },
    ],
    pdfUrl: '/assets/aistudio/odoXsns_Hackathon_519717d0.pdf',
    fileName: 'Odoo_x_SNS_Hiring_Hackathon_26_Nirmal_S.pdf',
  },
  {
    id: 'viksithon-2026',
    kind: 'achievement',
    category: 'Hackathons',
    title: 'VIKSITHON 2026',
    subtitle: 'State Level 24 Hours Hackathon · ISTE Tamil Nadu Section',
    issuer: 'KIT – Kalaignarkarunanidhi Institute of Technology',
    date: '23–24 October 2026',
    location: 'Coimbatore',
    certificateType: 'Participation Certificate',
    details: [
      { label: 'Type', value: 'State Level 24 Hours Hackathon' },
      { label: 'Organizer', value: 'KIT – Kalaignarkarunanidhi Institute of Technology' },
      { label: 'Association', value: 'ISTE Tamil Nadu Section' },
      { label: 'Dates', value: '23–24 October 2026' },
    ],
    pdfUrl: '/assets/aistudio/KIT_hackathon_d0c5ee0d.pdf',
    fileName: 'VIKSITHON_2026_KIT_Hackathon_Nirmal_S.pdf',
  },
  {
    id: 'yugam-2026-agentic-workshop',
    kind: 'achievement',
    category: 'Workshops',
    title: 'YUGAM 2026 — The Agentic Future: Reinventing Software Beyond SaaS',
    subtitle: 'Technical Workshop · Mega Techno Cultural Fest',
    issuer: 'Kumaraguru Institutions, Coimbatore',
    date: '4 March 2026',
    location: 'Coimbatore',
    certificateType: 'Certificate of Participation',
    details: [
      { label: 'Event', value: 'YUGAM 2026 (Mega Techno Cultural Fest)' },
      { label: 'Workshop', value: 'The Agentic Future: Reinventing Software Beyond SaaS' },
      { label: 'Venue', value: 'Kumaraguru Institutions, Coimbatore' },
      { label: 'Date', value: '4 March 2026' },
    ],
    pdfUrl: '/assets/aistudio/Workshop_certificate_26_19_YUG2607136_f2a2d2e3.pdf',
    fileName: 'YUGAM_2026_Agentic_Future_Workshop_Nirmal_S.pdf',
  },
  {
    id: 'letsupgrade-git-github',
    kind: 'achievement',
    category: 'Workshops',
    title: 'Git & GitHub Bootcamp',
    subtitle: '2-Day Hands-On Bootcamp · NSDC, ITM Edutech & GDG MAD',
    issuer: 'LetsUpgrade',
    date: '2–3 April 2026',
    certificateType: 'Successfully Completed',
    details: [
      { label: 'Organization', value: 'LetsUpgrade' },
      { label: 'Collaboration', value: 'NSDC, ITM Edutech Training Pvt. Ltd. & GDG MAD' },
      { label: 'Duration & Dates', value: '2 Days (2–3 April 2026) · Issued 3 April 2026' },
      { label: 'Certificate No.', value: 'LUEGGAPR12634' },
    ],
    verificationCode: 'LUEGGAPR12634',
    verificationUrl: 'https://www.letsupgrade.in/verify',
    pdfUrl: '/assets/aistudio/LUEGGAPR12634_1d640819.pdf',
    fileName: 'LetsUpgrade_Git_GitHub_Bootcamp_LUEGGAPR12634.pdf',
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    id: 'coursera-ucdavis-webdev',
    kind: 'certification',
    category: 'Certification',
    title: 'Introduction to Web Development',
    subtitle: 'University of California, Davis · Coursera',
    issuer: 'University of California, Davis',
    platform: 'Coursera',
    date: '21 December 2025',
    certificateType: 'Course Certificate',
    details: [
      { label: 'Institution', value: 'University of California, Davis' },
      { label: 'Platform', value: 'Coursera' },
      { label: 'Issued Date', value: '21 December 2025' },
      { label: 'Verification Code', value: 'C4BMBXLXKKS6' },
    ],
    verificationCode: 'C4BMBXLXKKS6',
    verificationUrl: 'https://coursera.org/verify/C4BMBXLXKKS6',
    pdfUrl: '/assets/aistudio/Coursera_Certificate__1__5d596a16.pdf',
    fileName: 'Coursera_UC_Davis_Intro_to_Web_Development.pdf',
  },
  {
    id: 'udemy-python-masterclass',
    kind: 'certification',
    category: 'Certification',
    title: 'The Complete Python Masterclass: Learn Python',
    subtitle: '13 Total Hours · Udemy',
    issuer: 'Udemy',
    platform: 'Udemy',
    date: '28 October 2025',
    certificateType: 'Certificate of Completion',
    details: [
      { label: 'Platform', value: 'Udemy' },
      { label: 'Duration', value: '13 Hours' },
      { label: 'Issued Date', value: '28 October 2025' },
      { label: 'Certificate ID', value: 'UC-44443be5-4ff4-4796-a749-2efc42942b34' },
    ],
    verificationCode: 'UC-44443be5-4ff4-4796-a749-2efc42942b34',
    verificationUrl: 'https://ude.my/UC-44443be5-4ff4-4796-a749-2efc42942b34',
    pdfUrl: '/assets/aistudio/Udemy_Certificate_2c21634b.pdf',
    fileName: 'Udemy_Complete_Python_Masterclass_Nirmal_S.pdf',
  },
  {
    id: 'forage-tata-genai-analytics',
    kind: 'certification',
    category: 'Certification',
    title: 'GenAI Powered Data Analytics Job Simulation',
    subtitle: 'Tata Group · Forage Practical Simulation',
    issuer: 'Forage (Tata)',
    platform: 'Forage',
    date: '2 June 2026',
    certificateType: 'Certificate of Completion',
    details: [
      { label: 'Platform', value: 'Forage (Tata)' },
      { label: 'Completion Date', value: '2 June 2026' },
      { label: 'Enrolment Code', value: 'wjnZMuyAhGgtCoqtE' },
      { label: 'User Verification Code', value: '69787f07557e8fbbe99c8eb2' },
    ],
    verificationCode: 'wjnZMuyAhGgtCoqtE',
    secondaryCode: { label: 'User Code', value: '69787f07557e8fbbe99c8eb2' },
    pdfUrl: '/assets/aistudio/Forge_certificate_01b8be1a.pdf',
    fileName: 'Forage_GenAI_Data_Analytics_Job_Simulation.pdf',
  },
  {
    id: 'hp-life-ai-beginners',
    kind: 'certification',
    category: 'Certification',
    title: 'AI for Beginners',
    subtitle: 'HP LIFE · Issued by HP Foundation',
    issuer: 'HP Foundation',
    platform: 'HP LIFE',
    date: '25 March 2026',
    certificateType: 'Certificate of Completion',
    details: [
      { label: 'Platform', value: 'HP LIFE' },
      { label: 'Issuer', value: 'HP Foundation' },
      { label: 'Issued Date', value: '25 March 2026' },
      { label: 'Serial Number', value: 'd285ce92-2569-447f-a227-4ea3aa0423e3' },
    ],
    verificationCode: 'd285ce92-2569-447f-a227-4ea3aa0423e3',
    pdfUrl: '/assets/aistudio/AI_for_Beginners_b85b181d.pdf',
    fileName: 'HP_LIFE_AI_for_Beginners_Nirmal_S.pdf',
  },
];

export const PHILOSOPHY_SLIDES: PhilosophySlide[] = [
  {
    id: 'purpose',
    quote:
      'Learning with purpose means going beyond syntax—understanding how architecture, data, and human usability fit together to create software that truly serves people.',
    label: 'NIRMAL S',
    sublabel: 'Engineering Philosophy · B.E. CSE',
  },
  {
    id: 'craft',
    quote:
      'Clean full-stack engineering balances expressive interfaces with resilient backend foundations, automated workflows, and code that stays readable long after launch.',
    label: 'NIRMAL S',
    sublabel: 'Full-Stack Craft · Software Engineering',
  },
  {
    id: 'ai',
    quote:
      'From oceanographic forecasting to cloud threat detection, I focus on applying machine learning thoughtfully where data-driven intelligence delivers measurable real-world clarity.',
    label: 'NIRMAL S',
    sublabel: 'Applied AI & Machine Learning',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'DISCOVER',
    description: 'Understanding core problem statements, users, and real-world requirements.',
    deliverables: [
      'Problem definition and user flow mapping',
      'Functional requirements and edge-case discovery',
      'Technology feasibility assessment',
    ],
    iconKey: 'discover',
  },
  {
    number: 2,
    title: 'DEFINE',
    description: 'Planning system architecture, data schemas, and practical technical milestones.',
    deliverables: [
      'Relational (PostgreSQL) or document (MongoDB) data modeling',
      'REST API contract specification',
      'Modular repository and service structure',
    ],
    iconKey: 'define',
  },
  {
    number: 3,
    title: 'DESIGN',
    description: 'Structuring clean interfaces, API contracts, and intuitive user flows.',
    deliverables: [
      'Responsive component hierarchy in React & Tailwind CSS',
      'Clear information architecture and typography scale',
      'Accessible navigation and form states',
    ],
    iconKey: 'design',
  },
  {
    number: 4,
    title: 'DEVELOP',
    description: 'Writing maintainable full-stack, Java backend, and ML code with clarity.',
    deliverables: [
      'Frontend components integrated with Node.js / Spring Boot APIs',
      'Python ML data pipelines where intelligence adds value',
      'Incremental Git commits and clean code reviews',
    ],
    iconKey: 'develop',
  },
  {
    number: 5,
    title: 'DELIVER',
    description: 'Testing, containerizing with Docker, automating CI/CD, and shipping reliably.',
    deliverables: [
      'Containerized packaging with Docker',
      'Automated CI/CD pipelines via Jenkins & GitHub Actions',
      'End-to-end verification and clean documentation',
    ],
    iconKey: 'deliver',
  },
];

export const VERIFIED_STATS = [
  {
    value: '04',
    label: 'FEATURED PROJECTS',
    iconKey: 'projects' as const,
  },
  {
    value: '18',
    label: 'CORE TECHNOLOGIES',
    iconKey: 'tech' as const,
  },
  {
    value: '10',
    label: 'VERIFIED CERTIFICATES',
    iconKey: 'degree' as const,
  },
  {
    value: 'B.E. CSE',
    label: 'FULL STACK & AI',
    iconKey: 'focus' as const,
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'multilingual-web-accessibility',
    title: 'Designing Multilingual Web Platforms for Real-World Accessibility',
    topic: 'Full Stack & UX · MediBridge',
    summary:
      'Key architectural patterns for separating language catalogs, keeping layouts resilient across scripts, and making healthcare information clear for everyday users.',
    readTime: '4 min read',
    keyTakeaways: [
      'Treat localization as a core data schema decision rather than an afterthought in UI strings.',
      'Keep dosage and critical instructions structured visually so hierarchy remains clear regardless of language length.',
      'Pair fast React state updates with indexed backend queries for low-latency lookup.',
    ],
    body: [
      'While building MediBridge, the central engineering challenge was not simply translating labels—it was ensuring that essential medicine details remained unambiguous across languages and screen sizes.',
      'By organizing medicine metadata into clean, normalized schemas in the backend and decoupling presentation components from language dictionaries in React, adding or updating translations becomes predictable without duplicating business logic.',
      'Equally important is layout restraint: generous whitespace, clear typographic contrast, and straightforward navigation ensure that first-time users can locate critical information quickly without cognitive overload.',
    ],
  },
  {
    id: 'clean-backend-foundations',
    title: 'Choosing Between Node.js, Spring Boot, MongoDB & PostgreSQL',
    topic: 'Backend Architecture',
    summary:
      'Practical principles from full-stack software engineering on aligning backend frameworks and database engines with domain complexity and data relationships.',
    readTime: '5 min read',
    keyTakeaways: [
      'Use PostgreSQL when relational constraints, joins, and transactional consistency define the domain (like LocalHub).',
      'Use MongoDB when nested catalogs and evolving document structures benefit from schema flexibility.',
      'Standardize request validation, error formatting, and Dockerized local environments across both Express.js and Spring Boot.',
    ],
    body: [
      'Working across both the JavaScript ecosystem (Node.js + Express.js) and Java (Spring Boot) highlights how much clarity comes from disciplined layering: controllers handle transport, services hold business rules, and repositories isolate persistence.',
      'In platforms such as LocalHub, structured business directories, categories, and customer inquiries map naturally to PostgreSQL tables with clean foreign keys and indexed search fields.',
      'Regardless of stack, pairing Git workflows with Docker and automated checks in GitHub Actions or Jenkins turns deployment from a manual checklist into a repeatable engineering habit.',
    ],
  },
  {
    id: 'applied-ml-telemetry',
    title: 'Bridging Python Machine Learning Models with Interactive Web Interfaces',
    topic: 'AI & Machine Learning · OceanPredict & CloudThreatDetection',
    summary:
      'How to turn analytical Python models into understandable, decision-ready web dashboards for marine forecasting and cloud anomaly detection.',
    readTime: '4 min read',
    keyTakeaways: [
      'Separate model inference pipelines from frontend rendering via well-typed JSON API contracts.',
      'Surface context alongside predictions—raw scores mean little without trends, baselines, and severity indicators.',
      'Containerize Python dependencies early with Docker to avoid environment drift between training and serving.',
    ],
    body: [
      'Machine learning projects like OceanPredict and CloudThreatDetection only become genuinely useful when their outputs are presented clearly to humans who need to interpret trends or respond to anomalies.',
      'A clean boundary between Python preprocessing/inference services and a responsive React visualization layer lets each side evolve independently—models can be retrained and evaluated while the UI stays fast and intuitive.',
      'Focused visualization design—highlighting unusual traffic spikes or temperature trends without cluttering the viewport—turns complex telemetry into immediate clarity.',
    ],
  },
];
