export const PROFILE = {
  name: 'Avinash Khandla',
  initials: 'AK',
  title: 'Aspiring Full Stack Developer',
  headline: 'Building Digital Experiences Through Code.',
  heroIntro:
    'Final-year Information Technology engineering student focused on building practical, database-backed web applications with React, Node.js, Express, and SQL.',
  email: 'avinashkhandla286@gmail.com',
  github: 'https://github.com/Avinash-khandla',
  linkedin: 'https://www.linkedin.com/in/avinashkhandla12',
  location: 'Surat / Limbdi, Gujarat, India',
  resumePath: '/Avinash_Khandla_Resume.pdf',
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used across coursework and full-stack projects.',
    items: [
      { name: 'JavaScript', note: 'Primary language' },
      { name: 'Python', note: 'Basic' },
      { name: 'C', note: 'Basic' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces with modern React.',
    items: [
      { name: 'HTML5', note: 'Semantic markup' },
      { name: 'CSS3', note: 'Responsive layouts' },
      { name: 'JavaScript (ES6+)', note: 'DOM & async fetch' },
      { name: 'React', note: 'Components & hooks' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing structured Express servers and authenticated endpoints.',
    items: [
      { name: 'Node.js', note: 'Runtime' },
      { name: 'Express.js', note: 'Routing & middleware' },
      { name: 'REST APIs', note: 'CRUD & JWT auth' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling, queries, and schema migrations.',
    items: [
      { name: 'SQL', note: 'Joins & constraints' },
      { name: 'PostgreSQL', note: 'Used in TaskFlow & DevConnect' },
      { name: 'MySQL', note: 'Academic & SQL practice' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Everyday version control, editor, and deployment workflows.',
    items: [
      { name: 'Git', note: 'Branching & commits' },
      { name: 'GitHub', note: 'Public repositories' },
      { name: 'VS Code', note: 'IDE' },
      { name: 'Vercel', note: 'Frontend deployment' },
      { name: 'Antigravity', note: 'AI coding workflow' },
      { name: 'ChatGPT', note: 'Study & debugging' },
    ],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud & AI',
    description: 'Foundational cloud and AI concepts gained through structured training.',
    items: [
      { name: 'Microsoft Azure Fundamentals', note: 'Foundational training' },
      { name: 'Azure AI Fundamentals', note: 'Foundational training' },
      { name: 'AI-Assisted Development', note: 'Iterative testing & review' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'taskflow',
    name: 'TaskFlow',
    subtitle: 'Full-Stack Task Management Application',
    description:
      'A full-stack task management web application where registered users organize daily work with custom categories, priorities, due dates, a monthly deadline calendar, and live completion analytics backed by PostgreSQL.',
    highlights: [
      'JWT authentication with bcrypt password hashing and rate-limited auth endpoints',
      'Task CRUD with search, priority/status/category filtering, sorting, and pagination',
      'Analytics dashboard, interactive calendar view, and persistent light/dark theme',
    ],
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'CSS3'],
    liveUrl: 'https://taskflow-fullstack-six.vercel.app',
    githubUrl: 'https://github.com/Avinash-khandla/TaskFlow-FullStack',
    views: [
      {
        label: 'Dark Dashboard',
        src: '/screenshots/taskflow-dashboard-dark.png',
        alt: 'TaskFlow dark mode analytics dashboard showing task counts, completion progress, and priority distribution',
      },
      {
        label: 'Light Dashboard',
        src: '/screenshots/taskflow-dashboard-light.png',
        alt: 'TaskFlow light mode dashboard with recent tasks and upcoming deadlines',
      },
      {
        label: 'My Tasks',
        src: '/screenshots/taskflow-tasks.png',
        alt: 'TaskFlow task management list with search, status filters, priority badges, and due dates',
      },
    ],
  },
  {
    id: 'devconnect',
    name: 'DevConnect',
    subtitle: 'Real-Time Developer Chat Platform',
    description:
      'A real-time developer communication workspace featuring public and private channels, direct messages, live online/offline presence, typing indicators, and syntax-highlighted code snippet sharing over Socket.io.',
    highlights: [
      'JWT-authenticated Socket.io WebSocket rooms with persistent PostgreSQL message history',
      'Syntax-highlighted code snippet composer supporting JS, Python, Java, C, SQL, and more',
      'Channel discovery, unread counters, message search, and responsive mobile drawers',
    ],
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'highlight.js'],
    liveUrl: 'https://devconnect-realtime-chat.vercel.app',
    githubUrl: 'https://github.com/Avinash-khandla/DevConnect-RealTime-Chat',
    views: [
      {
        label: 'Dark Workspace',
        src: '/screenshots/devconnect-workspace-dark.png',
        alt: 'DevConnect three-column dark workspace showing channels, live Python code snippet, and online members',
      },
      {
        label: 'Light Workspace',
        src: '/screenshots/devconnect-workspace-light.png',
        alt: 'DevConnect workspace in light mode with syntax-highlighted code blocks',
      },
    ],
  },
];

export const EDUCATION_AND_TRAINING = [
  {
    type: 'Academic Degree',
    period: '2023 – 2027 (Expected)',
    title: 'Bachelor of Engineering — Information Technology',
    institution: 'Swami Aatmanand Saraswati Institute of Technology, Surat',
    detail: 'Gujarat Technological University (GTU) · CGPA: 8.35 through Semester 6',
    points: [
      'Studying core computer science and IT subjects including Data Structures, DBMS, Operating Systems, and Web Development.',
      'Applying classroom SQL and programming concepts to build full-stack web applications.',
    ],
  },
  {
    type: 'Foundational Training',
    period: 'July 2026',
    title: 'Microsoft Azure & AI Foundational Training',
    institution: 'CloudThat Technologies',
    detail: 'Skill-based training exposure (not employment or official vendor certification)',
    points: [
      'Covered Microsoft Azure fundamentals (cloud architecture, virtual machines, storage, networking, and identity concepts).',
      'Studied Azure AI fundamentals including introductory machine learning, computer vision, NLP, and AI-assisted development workflows.',
    ],
  },
  {
    type: 'Self-Paced Coursework',
    period: 'Ongoing',
    title: 'Sigma Web Development Course',
    institution: 'CodeWithHarry',
    detail: 'Practical full-stack web development track',
    points: [
      'Strengthening fundamentals in semantic HTML, modern CSS layouts, JavaScript, React, Node.js, Express.js, and database integration.',
    ],
  },
];
