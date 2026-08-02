import type { NavItem } from '../types/portfolio';

export const siteConfig = {
  name: 'رامتین زند',
  title: 'برنامه نویس Full Stack',
  roles: ['React Developer', 'Node.js Developer'],
  url: 'https://ramtinzand.dev',
  email: 'ramtinzand.dev@gmail.com',
  description:
    'پورتفولیوی رامتین زند، توسعه‌دهنده فول‌استک متخصص React، Node.js و طراحی تجربه‌های دیجیتال مدرن.',
};

export const navItems: NavItem[] = [
  { label: 'خانه', href: '#home' },
  { label: 'درباره من', href: '#about' },
  { label: 'مهارت‌ها', href: '#skills' },
  { label: 'پروژه‌ها', href: '#projects' },
  { label: 'تعرفه‌ها', href: '#pricing' },
  { label: 'تماس', href: '#contact' },
];
