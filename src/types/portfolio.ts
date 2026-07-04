import type { ComponentType } from 'react';

export type PortfolioIcon = ComponentType<{ className?: string; size?: number }>;

export type NavItem = {
  label: string;
  href: string;
};

export type TechItem = {
  name: string;
  icon: PortfolioIcon;
};

export type Skill = TechItem & {
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'devops';
};

export type TimelineItem = {
  year: string;
  title: string;
  company: string;
  description: string;
};

export type Service = {
  title: string;
  description: string;
  icon: PortfolioIcon;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  category: 'وب اپلیکیشن' | 'فروشگاه' | 'داشبورد';
  image: string;
  stack: string[];
  github: string;
  demo: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type BlogPost = {
  title: string;
  excerpt: string;
  date: string;
  tag: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};
