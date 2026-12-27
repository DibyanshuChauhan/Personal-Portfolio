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
      'An AI-powered conversational application that uses an intelligent LangChain agent to decide when to search the web, generate contextual responses, and send research summaries through email.',
    challenges: [
      'Coordinating deterministic tool invocation between live Tavily web search and Gmail OAuth 2.0 dispatch inside a single conversational turn.',
      'Handling provider rate limits gracefully by failing over automatically from Mistral AI (open-mistral-7b) to Google Gemini (gemini-2.5-flash-lite) with clear user feedback.',
      'Converting LLM Markdown output into responsive styled HTML emails while isolating per-user chat history with HTTP-only JWT cookies and one-hour email verification links.',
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
      'ExpenseX is a full-stack personal finance and budget tracking application that helps users monitor expenses, manage budgets, analyze spending patterns, and understand their financial activity.',
    challenges: [
      'Computing real-time remaining balances, per-category spend percentages across 27 categories, and dynamic threshold alerts at 75% and 90% utilization.',
      'Upgrading legacy password hashes transparently at login while enforcing express-validator rules and JWT protection across user and admin routes.',
      'Packaging the React 19 frontend build and Express 5 REST API together into a single cohesive Render deployment with persistent dark and light themes.',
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
      'A practical inventory and order management application for tracking products, managing stock, creating customer orders, and reviewing sales through a clean React interface backed by an Express API and PostgreSQL.',
    challenges: [
      'Keeping product availability accurate as orders are created, paid, cancelled, and restored through transactional database operations.',
      'Designing an auditable stock-movement history that explains every inventory change instead of relying on a single mutable quantity.',
      'Separating the React client, Express route/controller/service layers, Zod validation, and parameterized PostgreSQL queries into a maintainable full-stack architecture.',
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
    role: 'Full Stack Intern',
    period: 'Current',
    websiteUrl: 'https://akctechnosolz.com/',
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
