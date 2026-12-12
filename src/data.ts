import { experienceYears } from './duration'

/** First professional role start — drives all "years of experience" figures. */
export const careerStart = 'Jun 2021'

/** Completed years of experience, computed live so it never goes stale. */
export const yearsExperience = experienceYears(careerStart)

export const profile = {
  name: 'Tejas Shinde',
  title: 'Frontend Engineer',
  tagline: `React · TypeScript · Redux · ${yearsExperience}+ Years Experience`,
  phone: '+91 8080110604',
  email: 'tejas.shinde.frontend@gmail.com',
  location: 'Mumbai / Bangalore',
  github: 'https://github.com/Tejas1252',
  linkedin: 'https://www.linkedin.com/in/tejas-shinde-284894189',
  summary: `Frontend Engineer with ${yearsExperience}+ years of experience building scalable, high-performance web applications using React and TypeScript. Proven track record of delivering user-centric solutions for e-learning platforms serving 300K+ users. Strong expertise in state management (Redux, Redux-Saga), performance optimisation, and reusable component architecture. Actively improving productivity using AI tools and contributing to quality through testing and automation.`,
}

export const stats = [
  { value: `${yearsExperience}+`, label: 'Years Experience' },
  { value: '300K+', label: 'Users Served' },
  { value: '~50%', label: 'Faster Load Times' },
  { value: '100%', label: 'Ownership Mindset' },
]

export type SkillGroup = { category: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux',
      'Redux-Saga',
      'HTML5',
      'CSS3',
      'SCSS',
      'Accessibility (WCAG, VoiceOver, JAWS, NVDA)',
    ],
  },
  { category: 'Mobile', items: ['React Native'] },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'Axios', 'Postman', 'Socket.IO'],
  },
  {
    category: 'Testing & Automation',
    items: [
      'React Testing Library',
      'Vitest',
      'Selenium',
      'Playwright',
      'Nightwatch',
      'Qase',
      'System Testing',
      'Test Automation',
      'Manual Testing with devices (MacBook, Windows, Chromebook, iPad)',
    ],
  },
  {
    category: 'Tools & Build',
    items: [
      'Vite',
      'Git',
      'GitHub',
      'Charles',
      'ESLint',
      'Prettier',
      'NPM',
      'pnpm',
      'Docker',
      'Checkmarx',
      'SonarQube',
    ],
  },
  {
    category: 'UI / UX',
    items: ['Figma', 'Responsive Design', 'Cross-browser Compatibility', 'Storybook'],
  },
  {
    category: 'AI-Assisted & Agentic Development',
    items: [
      'Claude Code',
      'Cursor AI',
      'GitHub Copilot',
      'Claude Skills',
      'MCP (Model Context Protocol)',
      'Spec-Driven Development',
      'Prompt Engineering',
      'Cardinal (PR code reviews)',
    ],
  },
  {
    category: 'MCP Integrations',
    items: ['Figma', 'GitHub', 'Jira', 'Confluence', 'Jenkins'],
  },
  {
    category: 'Visualisation',
    items: ['JSXGraph', 'Canvas (Create.js)'],
  },
]

export type Role = {
  title: string
  employmentType?: string
  period: string
  duration?: string
  location?: string
  points?: string[]
  skills?: string[]
}

export type Company = {
  company: string
  duration?: string
  location?: string
  roles: Role[]
  /** Optional path to a real logo in /public; falls back to a monogram. */
  logo?: string
  /** Monogram override + tile colour. */
  initials?: string
  accent?: string
}

export const experience: Company[] = [
  {
    company: 'Curriculum Associates',
    duration: '5 yrs 1 mo',
    initials: 'CA',
    accent: '#1a4fa0',
    roles: [
      {
        title: 'Software Engineer II',
        employmentType: 'Full-time',
        period: 'Jan 2025 – Present',
        duration: '1 yr 6 mos',
        location: 'Bengaluru, Karnataka, India · Hybrid',
        points: [
          'Promoted to Software Engineer II, recognising consistent high-quality delivery and impact on frontend systems.',
          'Developed responsive, user-friendly UI components in React and TypeScript for educational applications used by students and educators.',
          'Implemented Redux-Saga for efficient asynchronous state management.',
          'Owned custom Bar Graph and Table components used across the app; optimised Bar Graph performance, cutting load time by ~50%.',
          'Leveraged Cursor AI to accelerate development and automated system testing with Selenium and Vitest.',
          'Wrote unit and integration tests with React Testing Library and Vitest.',
          'Optimised monorepo automation (tsc --watch, pnpm, nodemon), reducing build overhead by ~50%.',
          'Led remediation of Software Composition Analysis (SCA) findings, cutting security vulnerabilities by 90% (854 to 84) within a single sprint by upgrading and securing third-party dependencies.',
          'Nominated to the company-wide security remediation squad; together we resolved SCA and SAST issues from Checkmarx, taking findings from a 14,677 baseline to almost 0 Critical and High across 57 repos.',
          'Built custom Claude Skills to streamline development workflows in a monorepo, improving productivity and reducing repetitive tasks.',
          'Adopted Spec-Driven Development with Claude as a daily engineering assistant, turning product requirements and technical specs into implementation plans, code, and test cases.',
        ],
        skills: ['React', 'TypeScript', 'Redux-Saga', 'Vitest', 'Selenium', 'Checkmarx', 'Claude Code'],
      },
      {
        title: 'Software Engineer I',
        employmentType: 'Full-time',
        period: 'Apr 2025 – Apr 2026',
        duration: '1 yr 1 mo',
        location: 'Bengaluru, Karnataka, India · Hybrid',
        points: [
          'Built and maintained scalable, reusable UI components aligned with Figma designs.',
          'Collaborated with design, QA, and product teams to ship high-quality user experiences.',
        ],
        skills: ['Redux-Saga', 'Communication', 'React', 'TypeScript', 'SCSS'],
      },
      {
        title: 'Frontend Developer',
        period: 'Jun 2021 – Dec 2024',
        duration: '3 yrs 7 mos',
        points: [
          'Engineered a front-end solution using TypeScript, React.js, Node.js, and Redux — eBooks and Interactive Editions for an e-learning platform serving 300,000+ users.',
          'Developed a quiz-based learning system, increasing student engagement and completion rates.',
          'Built interactive data visualisations (bar graphs, pie charts) using JSXGraph for educators.',
          'Improved accessibility using semantic HTML and WCAG guidelines, with screen-reader support (VoiceOver, JAWS, NVDA).',
          'Designed and implemented UI/UX workflows in Figma.',
        ],
      },
    ],
  },
  {
    company: 'Mitr Learning & Media Pvt. Ltd.',
    duration: '3 yrs 11 mos',
    location: 'Mumbai, Maharashtra, India',
    initials: 'ML',
    accent: '#1f7ae0',
    roles: [
      {
        title: 'Frontend Developer',
        employmentType: 'Full-time',
        period: 'Sep 2021 – Apr 2025',
        duration: '3 yrs 8 mos',
        location: 'Remote',
        points: [
          'Developed the i-Ready Connect platform used by 300K+ students with seamless cross-device compatibility.',
          'Integrated CI/CD and code-quality tooling (Jenkins, SonarQube); configured Node.js/Express backend integrations and CORS.',
        ],
        skills: ['JavaScript', 'React', 'Software Development', 'CI/CD'],
      },
      {
        title: 'Graduate Engineering Trainee',
        period: 'Jun 2021 – Aug 2021',
        duration: '3 mos',
        points: [
          'Ramped up on the codebase and contributed to UI features during the graduate program.',
        ],
        skills: ['JavaScript'],
      },
    ],
  },
  {
    company: 'Super Matrimony (Passion Project)',
    duration: 'Jun 2020 – Jun 2021',
    initials: 'SM',
    accent: '#db2777',
    roles: [
      {
        title: 'Full-stack Developer',
        period: 'Jun 2020 – Jun 2021',
        points: [
          'Built Super Matrimony, a full-stack matrimonial website for specially abled users, using React.js, Node.js, Redux, TypeScript, HTML, and CSS.',
          'Built interactive, dynamic user interfaces in React.js and created smooth animations with GSAP.',
          'Used GraphQL for efficient querying and MongoDB for scalable data storage.',
          'Built robust APIs with Express.js, managing routes and Node.js controllers for efficient request handling.',
        ],
        skills: ['React', 'Node.js', 'Express.js', 'GraphQL', 'MongoDB', 'GSAP'],
      },
    ],
  },
]

export type Project = {
  name: string
  blurb: string
  points: string[]
  tech: string[]
  live?: string
  github?: string
  image?: string
  imageAlt?: string
}

export const projects: Project[] = [
  {
    name: 'Study Buddy — AI-Powered Study Assistant',
    blurb:
      'A cloud-hosted full-stack AI app generating summaries, quizzes, flashcards, translations, and practice tests from notes and PDFs.',
    points: [
      'Architected and deployed frontend on Netlify and backend on Render.',
      'Integrated Google Gemini with multi-model fallback and retry for reliability.',
      'Implemented token-aware document chunking and server-side PDF processing.',
      'Established GitHub-driven CI/CD with secure, environment-based config.',
    ],
    tech: ['React', 'Node.js', 'Express', 'Gemini API', 'Netlify', 'Render', 'GitHub Actions'],
    live: 'https://poetic-praline-b09511.netlify.app/',
    github: 'https://github.com/Tejas1252/study-buddy',
    image: 'projects/study-buddy.jpg',
    imageAlt: 'Study Buddy app showing a sidebar of study tools — Simplify, Summary, Quiz, Flashcards — and a text input panel',
  },
  {
    name: 'Folio — AI-Assisted Study Library',
    blurb:
      'A standalone study-book site that turns Wikipedia research and uploaded PDFs into organised books and section summaries, built for the Build with Codex challenge.',
    points: [
      'Built with AI coding tooling (Codex) as the development partner, from planning through testing.',
      'Runs on Cloudflare Workers with a D1 database for accounts, books, and reading progress.',
      'Generates section summaries from PDFs, with an optional local-AI mode via Ollama so document text stays on the user\'s machine.',
      'Exports books and summaries as PDFs and saves per-section completion progress.',
    ],
    tech: ['TypeScript', 'Cloudflare Workers', 'D1', 'Ollama', 'AI'],
    live: 'https://folio-library.folio-study-library.workers.dev/',
    github: 'https://github.com/Tejas1252/folio-study-library',
    image: 'projects/folio.jpg',
    imageAlt: 'Folio home page with the headline "Curiosity looks good on paper" and a form to create a study book from a topic',
  },
  {
    name: 'Warehouse Control — Role-Based Warehouse Workspace',
    blurb:
      'A full-stack workspace for a 5×5 warehouse: users inspect the live map and shuttle, technicians move pallets, and auditors review historical occupancy.',
    points: [
      'Built a React + TypeScript UI with role-based views for users, technicians, auditors, and admins.',
      'Paired it with a separate Express + MongoDB API (its own repo) handling auth, access control, and pallet movement.',
      'Wrote real-browser Playwright end-to-end tests using isolated sessions and generated test records.',
      'Documented design decisions and AI-usage verification alongside the code.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Playwright'],
    github: 'https://github.com/Tejas1252/warehouse-control-ui',
    image: 'projects/warehouse-control.jpg',
    imageAlt: 'Warehouse Control app showing a 5×5 storage floor map with free, occupied, and transfer locations plus capacity counts',
  },
  {
    name: 'i-Ready Connect',
    blurb:
      'A large-scale quiz and learning platform used by 300K+ students across devices.',
    points: [
      'Implemented dynamic UI rendering and state management with React and Redux-Saga.',
      'Ensured cross-device compatibility and deep performance optimisation.',
      'Maintained high accessibility standards for diverse learners.',
    ],
    tech: ['React', 'TypeScript', 'Redux-Saga', 'SCSS', 'WCAG'],
  },
  {
    name: 'Data Visualisation System',
    blurb:
      'Interactive charts that turn educational data into clear, actionable insight.',
    points: [
      'Developed interactive charts using JSXGraph for educational insights.',
      'Improved data readability and engagement for students and educators.',
      'Optimised render performance for large datasets.',
    ],
    tech: ['JSXGraph', 'React', 'TypeScript', 'Canvas'],
  },
  {
    name: 'Cross-Platform Mobile App (Freelance)',
    blurb:
      'A freelance cross-platform mobile application built end-to-end with React Native and the MERN stack for a client.',
    points: [
      'Built a cross-platform mobile app with React Native backed by a MERN (MongoDB, Express, React, Node.js) stack.',
      'Implemented end-to-end features: authentication, REST APIs, and dynamic UI rendering.',
      'Optimised performance for a smooth experience across devices.',
      'Handled requirement gathering, development, and delivery independently.',
    ],
    tech: ['React Native', 'MongoDB', 'Express', 'Node.js', 'REST APIs'],
  },
]

export const education = [
  {
    degree: 'Bachelor of Engineering (Computer Engineering)',
    school: 'Don Bosco Institute of Technology',
    period: '2019 – 2021',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'Babasaheb Gawde Institute of Technology',
    period: '2016 – 2018',
  },
]

export const activities = [
  'Secretary, Toastmasters Club (Company) — led communication, event coordination, and team engagement.',
  'Vice President Education, Toastmasters Club (Company).',
  'Participated in company-level hackathons (India & US), building innovative solutions under tight timelines.',
  'Experienced in Agile/Scrum environments with a focus on clean, maintainable code.',
  'Strong understanding of performance optimisation, accessibility (WCAG), and scalable frontend architecture.',
]
