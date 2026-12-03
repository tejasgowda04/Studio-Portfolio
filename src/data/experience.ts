import type { EngineeringHighlight, ExperienceItem } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'Oct 2025 – Present',
    role: 'Freelance Full Stack Developer',
    company: 'Self-employed',
    bullets: [
      'Delivered web solutions for 20+ clients across business, construction, interiors, events and e-commerce.',
      'Owned projects end to end: requirements, planning, interface, backend integration, testing, deployment and client handover.',
      'Integrated enquiry capture, authentication, database operations, WhatsApp communication and online payments.',
      'Used AI-assisted tools to speed up development and troubleshooting.',
    ],
  },
  {
    period: 'Internship',
    role: 'Python Full Stack Development Intern',
    company: 'Ethnotech Academy',
    bullets: [
      'Contributed to FoodWasteChain, a Django platform connecting food donors with recipients.',
      'Worked on AI-based matching, QR-based verification, geolocation routing and blockchain-related verification concepts.',
      'Built role-based dashboards with PostgreSQL, REST APIs, authentication and email automation.',
    ],
  },
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    number: '01',
    title: 'Sri Sai Interiors',
    chips: ['React', 'React Router', 'Tailwind CSS', 'Express.js', 'Node.js'],
    bullets: [
      'Business website for an interior design studio with services, portfolio, project details, blog, testimonials and contact.',
      'Admin dashboard and lead-management CRM: search and filtering, lead status and notes, analytics charts, CSV export.',
      'Conversational lead-capture chatbot with multi-step enquiry collection and session persistence.',
    ],
  },
  {
    number: '02',
    title: 'Infinity Products',
    chips: ['E-commerce', 'Razorpay', 'Admin workflows'],
    bullets: [
      'Custom e-commerce solution for a lighting products business, with product discovery and a streamlined purchase journey.',
      'Planned checkout and Razorpay integration, alongside an order-management workflow.',
      'Hybrid fulfilment flow covering prepaid orders and cash on delivery with an advance-payment step.',
    ],
  },
  {
    number: '03',
    title: 'Personal Trading Journal',
    chips: ['Personal project', 'Trading management'],
    bullets: [
      'Structured journal to record trading account, instrument, session, setup rationale, trade outcome and profit or loss.',
      'Trade-by-trade records and daily summaries to support performance review and consistency tracking.',
    ],
  },
];
