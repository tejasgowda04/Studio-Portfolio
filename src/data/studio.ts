import type { ProcessStep, WhyStudioItem } from '../types';

export const MARQUEE_ITEMS = [
  'Interior studios',
  'Event companies',
  'Construction firms',
  'Fashion brands',
  'Startups',
  'Product brands',
];

export const WHY_STUDIO: WhyStudioItem[] = [
  {
    title: 'One person, start to finish',
    description:
      'Requirements, design, development and deployment all handled by me, so nothing gets lost between teams.',
  },
  {
    title: 'Built to bring in customers',
    description:
      'SEO, page speed, mobile responsiveness, enquiry forms and WhatsApp integration come standard.',
  },
  {
    title: 'Real full stack depth',
    description:
      'Beyond brochure sites: Django and React apps, databases, authentication, CRM dashboards and payment gateways.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Requirements',
    description: 'We agree on your goals, pages, features and timeline.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'I design the look, feel and structure around your brand.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'I develop it, add Firebase, WhatsApp and payments, and test on every screen.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'It goes live, optimized for speed and search.',
  },
];

export const PERSONAL_PROFILE = {
  initials: 'TG',
  photoSrc: '/tejas-profile.webp',
  name: 'Tejas G',
  role: 'Full stack developer',
  location: 'Mandya, Karnataka',
  bio: 'BCA graduate (2026, CGPA 8.19) from MIT Degree College, Mysore. Freelancing since October 2025 with 20+ clients, after a Python Full Stack Development internship at Ethnotech Academy.',
  skills: [
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'Python',
    'Django',
    'PostgreSQL',
    'Firebase',
    'Supabase',
  ],
};

export const CONTACT_INFO = {
  email: 'tejasgmandya@gmail.com',
  whatsappNumber: '917411222678',
  whatsappDisplay: '+91 74112 22678',
  whatsappUrl: 'https://wa.me/917411222678',
  githubUrl: 'https://github.com/tejasgowda04',
  githubHandle: '@tejasgowda04',
  resumeUrl: '/Tejas_CV.pdf',
  location: 'Mandya, Karnataka',
  studioOptions: ['Business website', 'E-commerce', 'Web app', 'AI automation'],
  portfolioOptions: ['Full-time role', 'Internship', 'Freelance project'],
};
