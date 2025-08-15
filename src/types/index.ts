// Core Types for Portfolio Website

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  current: string;
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  orcid?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  level: 'Provincial' | 'National' | 'International';
  position: string;
  year: number;
  description: string;
  impact?: string;
  category: 'Research' | 'Competition' | 'Leadership' | 'Academic';
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  period: {
    start: string;
    end: string | 'Present';
  };
  description: string;
  achievements: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  category: 'Research' | 'Leadership' | 'Academic' | 'Professional';
  skills: string[];
}

export interface Skill {
  name: string;
  category: 'Programming' | 'Agricultural' | 'Research' | 'Management' | 'Language';
  proficiency: number; // 0-100
  icon?: string;
  description?: string;
}

export interface Research {
  id: string;
  title: string;
  authors: string[];
  journal?: string;
  conference?: string;
  year: number;
  abstract: string;
  keywords: string[];
  doi?: string;
  url?: string;
  citations?: number;
  category: 'Environmental' | 'Agricultural' | 'Biotechnology' | 'Sustainability';
  status: 'Published' | 'Under Review' | 'In Progress' | 'Completed';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: 'Research' | 'Academic' | 'Leadership' | 'Technical';
  period: {
    start: string;
    end: string;
  };
  outcomes: string[];
  links?: {
    github?: string;
    demo?: string;
    paper?: string;
  };
  images?: string[];
  featured: boolean;
}

export interface Statistics {
  researchPapers: number;
  competitionAwards: number;
  studentsMentored: number;
  revenueGrowth: number;
  sponsorsNegotiated: number;
  teamMembers: number;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  type: 'collaboration' | 'supervision' | 'partnership' | 'speaking' | 'networking' | 'other';
}

export interface AnimationConfig {
  duration: number;
  delay?: number;
  easing?: string;
  stagger?: number;
}

export interface ParticleConfig {
  count: number;
  types: ('dna' | 'molecule' | 'leaf' | 'geometric')[];
  speed: number;
  size: {
    min: number;
    max: number;
  };
  opacity: {
    min: number;
    max: number;
  };
}

export interface ThemeColors {
  primary: {
    navy: string;
    gold: string;
    white: string;
  };
  secondary: {
    gray: string;
    blue: string;
    green: string;
  };
  accent: {
    purple: string;
    emerald: string;
    coral: string;
    cyan: string;
    orange: string;
  };
  space: {
    blue: string;
    gold: string;
  };
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
}

// Animation Hook Types
export interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export interface UseParallaxOptions {
  speed: number;
  direction: 'vertical' | 'horizontal';
}

export interface UseMagneticHoverOptions {
  strength: number;
  ease: string;
}

// Component Props Types
export interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export interface CardProps {
  className?: string;
  hover?: boolean;
  glass?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

export interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// SEO Types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
  structuredData?: object;
}
