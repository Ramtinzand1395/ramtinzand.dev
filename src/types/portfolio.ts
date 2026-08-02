// import type { ComponentType } from 'react';

// export type PortfolioIcon = ComponentType<{ className?: string; size?: number }>;

// export type NavItem = {
//   label: string;
//   href: string;
// };

// export type TechItem = {
//   name: string;
//   icon: PortfolioIcon;
// };

// export type Skill = TechItem & {
//   level: number;
//   category: 'frontend' | 'backend' | 'database' | 'devops';
// };

// export type TimelineItem = {
//   year: string;
//   title: string;
//   company: string;
//   description: string;
// };

// export type Service = {
//   title: string;
//   description: string;
//   icon: PortfolioIcon;
// };

// export type Project = {
//   id: number;
//   title: string;
//   description: string;
//   category: 'وب اپلیکیشن' | 'فروشگاه' | 'داشبورد';
//   image: string;
//   stack: string[];
//   github: string;
//   demo: string;
// };

// export type Stat = {
//   label: string;
//   value: number;
//   suffix?: string;
// };

// export type Testimonial = {
//   name: string;
//   role: string;
//   quote: string;
// };

// export type BlogPost = {
//   title: string;
//   excerpt: string;
//   date: string;
//   tag: string;
// };

// export type PricingPlan = {
//   name: string;
//   price: string;
//   description: string;
//   features: string[];
//   highlighted?: boolean;
// };

// export type FaqItem = {
//   question: string;
//   answer: string;
// };

import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type AppIcon = LucideIcon | IconType;

export interface TechItem {
  name: string;
  icon: AppIcon;
}

export interface Skill {
  name: string;
  icon: AppIcon;
  level: number;
  category: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: AppIcon;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  stack: string[];
  github: string;
  demo: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  tag: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: AppIcon;
}