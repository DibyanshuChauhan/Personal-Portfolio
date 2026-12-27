export const PROFILE = {
  brand: 'DIBYANSHU.CHAUHAN',
  name: 'Dibyanshu Chauhan',
  title: 'Full-Stack JavaScript Developer | MERN Stack | AI Integration',
  location: 'Rishikesh, Uttarakhand, India',
  email: 'cdivyanshu98@gmail.com',
  github: 'https://github.com/DibyanshuChauhan',
  linkedin: 'https://www.linkedin.com/in/dibyanshu-chauhan/',
  resumeUrl: '/Dibyanshu_Chauhan_Resume.pdf',
  resumeFilename: 'Dibyanshu_Chauhan_Resume.pdf',
  availabilityLabel: 'AVAILABLE FOR INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  heroDescription:
    "I'm Dibyanshu, a Full-Stack JavaScript Developer pursuing my MCA. I build scalable web applications, integrate intelligent AI systems, and turn complex ideas into functional digital products.",
  heroTags: [
    'Full-Stack Developer',
    'MERN Stack',
    'AI Integration',
    'Based in India',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Full-Stack Development',
    description:
      'Building complete applications using React, Node.js, Express, and MongoDB.',
  },
  {
    index: '02',
    title: 'AI Integration',
    description:
      'Working with LangChain, LLMs, agentic workflows, and external APIs.',
  },
  {
    index: '03',
    title: 'Product Engineering',
    description:
      'Developing practical applications with authentication, analytics, and real-world functionality.',
  },
];

export const SKILL_CATEGORIES = [
  {
    code: '01 // LANG',
    category: 'Programming Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'Python', 'SQL'],
  },
  {
    code: '02 // UI',
    category: 'Frontend',
    items: [
      'React.js',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Chart.js',
      'Framer Motion',
      'Vite',
      'Socket.IO Client',
      'Leaflet.js',
      'Locomotive Scroll',
      'Shery.js',
    ],
  },
  {
    code: '03 // API',
    category: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'REST API Design',
      'JWT Authentication',
      'Bcrypt',
      'Express Validator',
      'Zod',
      'Gmail API',
      'OAuth 2.0',
      'Nodemailer',
      'Socket.IO',
      'EJS',
    ],
  },
  {
    code: '04 // DATA',
    category: 'Databases',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL'],
  },
  {
    code: '05 // LLM',
    category: 'AI & LLM Integration',
    items: [
      'LangChain',
      'AI Agents',
      'Tool Calling',
      'Mistral AI',
      'Google Gemini',
      'Tavily API',
      'Prompt Engineering',
    ],
  },
  {
    code: '06 // OPS',
    category: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Render',
      'pgAdmin',
      'TablePlus',
      'Agile/Scrum Basics',
    ],
  },
  {
    code: '07 // CS',
    category: 'Core Computer Science',
    items: [
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'perplexity-ai-assistant',
    number: 'PROJECT 01',
    title: 'AI-Powered Web Search & Email Assistant',
    category: 'AI Application / Full-Stack MERN',
    githubUrl: 'https://github.com/DibyanshuChauhan/Perplexity',
    overview:
      'Research often means switching between search, note-taking, and email. This assistant brings those steps into one conversation: it can answer directly, search the web when needed, and send a concise research briefing by email.',
    challenges: [
      'Letting an agent choose between a normal response, a web search, and an email action while keeping the tools connected to the same chat flow.',
      'Keeping responses available when the primary model is rate-limited by adding a Google Gemini fallback after Mistral AI.',
      'Connecting the full experience to account verification, HTTP-only JWT sessions, user-scoped chat history, and readable HTML email briefings.',
    ],
    features: [
      'LangChain agent with dynamic tool calling',
      'Tavily-powered live web search for time-sensitive queries',
      'Mistral AI primary model with automatic Google Gemini fallback',
      'Gmail API integration with OAuth 2.0 refresh tokens',
      'Markdown-to-HTML research briefings rendered as inline chat status cards',
      'User signup with 1-hour email verification links & Bcrypt hashing',
      'JWT sessions in HTTP-only cookies & user-scoped chat history',
      'Redux Toolkit state architecture for authentication and chat streams',
    ],
    techStack: [
      'React 19',
      'Redux Toolkit',
      'Node.js',
      'Express 5',
      'MongoDB',
      'LangChain',
      'Mistral AI',
      'Google Gemini',
      'Tavily API',
      'Gmail API',
      'Render',
    ],
  },
  {
    id: 'expensex-finance',
    number: 'PROJECT 02',
    title: 'ExpenseX',
    subtitle: 'Personal Finance & Budget Tracker',
    category: 'Personal Finance / MERN Application',
    githubUrl: 'https://github.com/DibyanshuChauhan/ExpenseX',
    liveUrl: 'https://expensex-jrcw.onrender.com/',
    overview:
      'ExpenseX turns day-to-day expense entries into a clearer budget picture. Users can set spending limits, review category-level activity, and compare weekly or monthly spending with their plan.',
    challenges: [
      'Turning expense records into remaining-budget figures, category percentages across 27 categories, and alerts at 75% and 90% utilization.',
      'Combining validated requests and JWT-protected user/admin routes with a login flow that upgrades legacy password hashes.',
      'Bringing the React interface and Express API together in one deployment, with chart-based summaries, CSV export, and theme persistence.',
    ],
    features: [
      'Expense tracking across 27 structured spending categories',
      'Custom user-set budget management with live remaining balance',
      'Category-wise spending percentage breakdown',
      'Weekly and monthly Chart.js budget-vs-spend bar charts',
      'Budget utilization threshold indicators at 75% and 90%',
      'CSV export for selected date periods',
      'Secure JWT authentication, Bcrypt hashing & Express Validator',
      'Admin panel for user management, account spend review & feedback moderation',
    ],
    techStack: [
      'React 19',
      'Tailwind CSS v4',
      'Chart.js',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Bcrypt',
      'Express Validator',
      'Render',
    ],
  },
  {
    id: 'stockroom-inventory',
    number: 'PROJECT 03',
    title: 'StockRoom',
    subtitle: 'Inventory & Order Management System',
    category: 'Business Operations / Full-Stack Application',
    githubUrl: 'https://github.com/DibyanshuChauhan/StockRoom',
    overview:
      'StockRoom connects product inventory to the order lifecycle. Creating and cancelling orders affects available stock, while a movement history and sales dashboard help explain what changed and how the business is performing.',
    challenges: [
      'Representing pending, paid, and cancelled orders while keeping stock deductions and cancellation restores consistent.',
      'Recording stock movements so inventory changes have an audit trail instead of being represented only by a changing quantity.',
      'Structuring the React client and Express API around route/controller/service layers, with Zod validation and parameterized PostgreSQL queries.',
    ],
    features: [
      'Product search, filtering, sorting, pagination, creation, and editing',
      'Customer order workflow with pending, paid, and cancelled states',
      'Inventory deduction on order creation and restoration on cancellation',
      'Stock movement history for auditable inventory changes',
      'Dashboard with monthly revenue, top products, and low-stock alerts',
      'Zod request validation and parameterized SQL queries',
    ],
    techStack: [
      'React 18',
      'React Router 6',
      'Vite 6',
      'Node.js 20+',
      'Express 4',
      'PostgreSQL 14+',
      'Zod',
      'Parameterized SQL',
    ],
  },
  {
    id: 'devcollab',
    number: 'PROJECT 04',
    title: 'DevCollab',
    subtitle: 'Team Project Collaboration Platform',
    category: 'Developer Collaboration / Full-Stack Application',
    githubUrl: 'https://github.com/DibyanshuChauhan/DevCollab',
    overview:
      'DevCollab gives software teams one project-based workspace to plan work, coordinate in real time, review changes, and keep engineering knowledge together. It combines project membership and roles with Kanban tasks, discussions, code reviews, reusable snippets, notifications, and activity history.',
    challenges: [
      'Enforcing platform and project-scoped roles on the server while supporting secure access tokens and rotating, revocable refresh sessions.',
      'Keeping project work in sync through authenticated Socket.IO rooms without relying on real-time events for initial screen state.',
      'Structuring a React client and TypeScript/Express API with validated requests, MongoDB-backed workflows, and security and rate-limit middleware.',
    ],
    features: [
      'Project workspaces with member invitations and role-based access control',
      'Kanban task tracking with discussions and project activity history',
      'Peer code-review requests and reusable shared code snippets',
      'Real-time project updates and notifications with Socket.IO',
      'JWT access tokens with rotating, server-tracked refresh sessions',
      'Zod request validation, rate limiting, and security middleware',
      'Responsive React client and TypeScript API server',
      'Vitest-based client and server test suites',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS',
      'Node.js',
      'Express 4',
      'MongoDB',
      'Mongoose',
      'Socket.IO',
      'JWT',
      'Zod',
      'Vitest',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'IMS Unison University',
    location: 'Dehradun, Uttarakhand, India',
    degree: 'Master of Computer Applications (MCA)',
    period: '2025 – 2027 (Expected)',
    metricLabel: 'Current CGPA',
    metricValue: '8.33 / 10',
  },
  {
    institution: 'HNB Garhwal University',
    location: 'Srinagar, Uttarakhand, India',
    degree: 'Bachelor of Science in Information Technology (BSc IT)',
    period: '2022 – 2025',
    metricLabel: 'Final CGPA',
    metricValue: '6.66 / 10',
  },
];

export const BEYOND_CODE = [
  {
    index: '01',
    organization: 'NASA Space Apps Challenge',
    role: 'Hackathon Participant',
    points: [
      'Collaborated in a team of 4–5 to develop an environmental solution using Earth satellite data and geospatial analysis to identify suitable tree plantation locations.',
      'Developed a prototype recommendation engine that suggests region-specific plant species using geographical and environmental data.',
    ],
  },
  {
    index: '02',
    organization: 'DRR Club — IMS Unison University',
    role: 'Vice President',
    points: [
      'Organized a First Aid and Basic Life Support (BLS) workshop in collaboration with NSS, reaching more than 100 students.',
    ],
  },
  {
    index: '03',
    organization: 'Discipline Committee — IMS Unison University',
    role: 'Core Member',
    points: [
      'Contributed to event logistics and discipline management during university-wide and inter-university events, including Lamhe.',
    ],
  },
];

export const EXPERIENCE = [
  {
    organization: 'AKC Technosolz (OPC) Pvt Ltd',
    role: 'Full-Stack Developer Intern',
    period: 'December 2026 – Present',
    websiteUrl: 'https://akctechnosolz.com/',
    points: [
      'Working with the MERN stack as part of my full-stack development internship.',
      'Currently expanding my database skills with PostgreSQL, a relational database, and building projects to apply what I learn.',
    ],
  },
];

export const PHILOSOPHY = [
  {
    code: 'P-01',
    title: 'Build with purpose',
    description: 'Every feature should solve a meaningful problem.',
  },
  {
    code: 'P-02',
    title: 'Engineer for reliability',
    description: 'Good software needs thoughtful architecture and secure foundations.',
  },
  {
    code: 'P-03',
    title: 'Stay curious',
    description: 'Keep learning, experimenting, and improving.',
  },
];
