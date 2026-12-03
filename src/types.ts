export type ViewMode = 'studio' | 'portfolio';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  featured?: boolean;
  location: string;
  description: string;
  tags: string[];
  url: string;
  gradient: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  navItems: [string, string];
}

export interface SoftwareBuildItem {
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface EngineeringHighlight {
  number: string;
  title: string;
  chips: string[];
  bullets: string[];
}

export interface CoreSkillItem {
  iconId: string;
  name: string;
  subtitle: string;
  color: string;
  textColor: string;
}

export interface StackToken {
  iconId: string;
  label: string;
  color: string;
  textColor: string;
}

export interface StackLayer {
  number: string;
  title: string;
  subtitle: string;
  tokens: StackToken[];
}

export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
  grade: string;
}

export interface CertificateItem {
  id: string;
  issuer: string;
  title: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  recipient: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyStudioItem {
  title: string;
  description: string;
}
