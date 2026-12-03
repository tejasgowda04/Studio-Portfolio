import type { CoreSkillItem, EducationItem, StackLayer } from '../types';

export const CORE_SKILLS: CoreSkillItem[] = [
  {
    iconId: 'ic-python',
    name: 'Python',
    subtitle: 'Django, FastAPI, Flask',
    color: '#3776AB',
    textColor: '#fff',
  },
  {
    iconId: 'ic-javascript',
    name: 'JavaScript',
    subtitle: 'ES6+ · React, Node, Express',
    color: '#F7DF1E',
    textColor: '#1c1814',
  },
  {
    iconId: 'ic-typescript-icon',
    name: 'TypeScript',
    subtitle: 'Typed, scalable React apps',
    color: '#3178C6',
    textColor: '#fff',
  },
  {
    iconId: 'ic-react',
    name: 'React.js',
    subtitle: 'Vite · Tailwind CSS',
    color: '#149ECA',
    textColor: '#fff',
  },
  {
    iconId: 'ic-django-icon',
    name: 'Django',
    subtitle: 'Full stack web apps',
    color: '#0C4B33',
    textColor: '#fff',
  },
  {
    iconId: 'ic-postgresql',
    name: 'PostgreSQL',
    subtitle: 'Relational data · Supabase',
    color: '#336791',
    textColor: '#fff',
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    number: '01',
    title: 'Interface',
    subtitle: 'What visitors see, tap and scroll',
    tokens: [
      { iconId: 'ic-html-5', label: 'HTML5', color: '#E34F26', textColor: '#fff' },
      { iconId: 'ic-css-3', label: 'CSS3', color: '#1572B6', textColor: '#fff' },
      { iconId: 'ic-react', label: 'React.js', color: '#149ECA', textColor: '#fff' },
      { iconId: 'ic-tailwindcss-icon', label: 'Tailwind CSS', color: '#0EA5E9', textColor: '#fff' },
      { iconId: 'ic-vitejs', label: 'Vite', color: '#7C5CF0', textColor: '#fff' },
      { iconId: 'ic-responsive', label: 'Responsive design', color: '#1c1814', textColor: '#fff' },
    ],
  },
  {
    number: '02',
    title: 'Logic & APIs',
    subtitle: 'The server side that does the work',
    tokens: [
      { iconId: 'ic-nodejs-icon', label: 'Node.js', color: '#5FA04E', textColor: '#fff' },
      { iconId: 'ic-express', label: 'Express.js', color: '#3b3b3b', textColor: '#fff' },
      { iconId: 'ic-django-icon', label: 'Django', color: '#0C4B33', textColor: '#fff' },
      { iconId: 'ic-flask', label: 'Flask', color: '#3b3b3b', textColor: '#fff' },
      { iconId: 'ic-fastapi-icon', label: 'FastAPI', color: '#009688', textColor: '#fff' },
      { iconId: 'ic-rest', label: 'REST APIs', color: '#C2562B', textColor: '#fff' },
    ],
  },
  {
    number: '03',
    title: 'Data & services',
    subtitle: 'Where everything is stored and secured',
    tokens: [
      { iconId: 'ic-postgresql', label: 'PostgreSQL', color: '#336791', textColor: '#fff' },
      { iconId: 'ic-firebase', label: 'Firebase', color: '#FFB300', textColor: '#1c1814' },
      { iconId: 'ic-supabase-icon', label: 'Supabase', color: '#2FB67C', textColor: '#fff' },
      { iconId: 'ic-sqlite', label: 'SQLite', color: '#0F80CC', textColor: '#fff' },
    ],
  },
  {
    number: '04',
    title: 'Testing & delivery',
    subtitle: 'Checked, versioned and shipped',
    tokens: [
      { iconId: 'ic-cypress-icon', label: 'Cypress', color: '#1b1f2a', textColor: '#fff' },
      { iconId: 'ic-postman-icon', label: 'Postman', color: '#FF6C37', textColor: '#fff' },
      { iconId: 'ic-git-icon', label: 'Git', color: '#F05032', textColor: '#fff' },
      { iconId: 'ic-github-icon', label: 'GitHub', color: '#181717', textColor: '#fff' },
      { iconId: 'ic-visual-studio-code', label: 'VS Code', color: '#007ACC', textColor: '#fff' },
    ],
  },
  {
    number: '05',
    title: 'AI-assisted workflow',
    subtitle: 'Faster builds, cleaner code',
    tokens: [
      { iconId: 'ic-prompt', label: 'Prompt engineering', color: '#A5622B', textColor: '#fff' },
      { iconId: 'ic-openai-icon', label: 'ChatGPT', color: '#10A37F', textColor: '#fff' },
      { iconId: 'ic-claude-icon', label: 'Claude', color: '#D97757', textColor: '#fff' },
      { iconId: 'ic-google-gemini', label: 'Gemini', color: '#4285F4', textColor: '#fff' },
      { iconId: 'ic-cursor', label: 'Cursor', color: '#111', textColor: '#fff' },
      { iconId: 'ic-github-copilot', label: 'GitHub Copilot', color: '#6e40c9', textColor: '#fff' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    year: '2026',
    degree: 'Bachelor of Computer Applications',
    institution: 'MIT Degree College, Mysore',
    grade: 'CGPA 8.19',
  },
  {
    year: '2023',
    degree: 'Pre-University Course',
    institution: 'Govt PU College, Police Colony, Mandya',
    grade: '62%',
  },
  {
    year: '2021',
    degree: 'SSLC',
    institution: 'Abhinava Bharathi Vidhya Kendra, Mandya',
    grade: '89%',
  },
];
