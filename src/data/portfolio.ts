import { Code2, LayoutDashboard, ServerCog, ShoppingBag, Sparkles } from 'lucide-react';
import {
  FaDocker,
  FaGithub,
  // FaGraphql,
  FaInstagram,
  FaLinkedin,
  FaNodeJs,
  FaReact,
  FaTelegram,
} from 'react-icons/fa';
import { SiExpress, SiMongodb, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript } from 'react-icons/si';
import projectOne from '../assets/project-orbit.svg';
import projectThree from '../assets/project-pulse.svg';
import projectTwo from '../assets/project-store.svg';
import type {
  BlogPost,
  FaqItem,
  PricingPlan,
  Project,
  Service,
  Skill,
  Stat,
  TechItem,
  Testimonial,
  TimelineItem,
} from '../types/portfolio';

export const technologies: TechItem[] = [
  { name: 'React', icon: FaReact },
  { name: 'Next', icon: SiNextdotjs },
  { name: 'Node', icon: FaNodeJs },
  { name: 'Express', icon: SiExpress },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Docker', icon: FaDocker },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Tailwind', icon: SiTailwindcss },
  // { name: 'GraphQL', icon: FaGraphql },
];

export const skills: Skill[] = [
  { name: 'React', icon: FaReact, level: 96, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 91, category: 'frontend' },
  { name: 'TypeScript', icon: SiTypescript, level: 94, category: 'frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 95, category: 'frontend' },
  { name: 'Node.js', icon: FaNodeJs, level: 90, category: 'backend' },
  { name: 'Express', icon: SiExpress, level: 88, category: 'backend' },
  { name: 'MongoDB', icon: SiMongodb, level: 86, category: 'database' },
  { name: 'PostgreSQL', icon: SiPostgresql, level: 84, category: 'database' },
  { name: 'Docker', icon: FaDocker, level: 78, category: 'devops' },
  // { name: 'GraphQL', icon: FaGraphql, level: 82, category: 'backend' },
];

export const timeline: TimelineItem[] = [
  {
    year: '۱۴۰۰',
    title: 'شروع مسیر حرفه‌ای Frontend',
    company: 'پروژه‌های محصول محور',
    description: 'طراحی رابط‌های واکنش‌گرا با تمرکز روی تجربه کاربری، سرعت و انیمیشن‌های نرم.',
  },
  {
    year: '۱۴۰۱',
    title: 'توسعه بک‌اند و API',
    company: 'سیستم‌های مقیاس‌پذیر',
    description: 'پیاده‌سازی REST و GraphQL، احراز هویت امن و معماری ماژولار با Node.js.',
  },
  {
    year: '۱۴۰۳',
    title: 'Full Stack Product Engineer',
    company: 'استارتاپ‌ها و برندها',
    description: 'ساخت محصول کامل از طراحی تا توسعه، مانیتورینگ، بهینه‌سازی و تحویل نهایی.',
  },
];

export const services: Service[] = [
  { title: 'طراحی سایت', description: 'وب‌سایت‌های سریع، مدرن و قابل توسعه با رابط کاربری ممتاز.', icon: Sparkles },
  { title: 'فروشگاه اینترنتی', description: 'تجربه خرید روان، پنل سفارشات و پرداخت امن برای رشد فروش.', icon: ShoppingBag },
  { title: 'پنل مدیریت', description: 'داشبوردهای تحلیلی، مدیریت کاربران و جریان‌های عملیاتی دقیق.', icon: LayoutDashboard },
  { title: 'API Development', description: 'طراحی API امن، مستند، تست‌پذیر و آماده مقیاس‌پذیری.', icon: ServerCog },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'داشبورد Orbit CRM',
    description: 'داشبورد مدیریتی با نمودارهای زنده، سطح دسترسی و گزارش‌گیری پیشرفته.',
    category: 'داشبورد',
    image: projectOne,
    stack: ['React', 'TypeScript', 'GraphQL'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 2,
    title: 'فروشگاه Neon Commerce',
    description: 'فروشگاه اینترنتی با فیلتر هوشمند، پرداخت، سبد خرید و تجربه موبایل عالی.',
    category: 'فروشگاه',
    image: projectTwo,
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    id: 3,
    title: 'پلتفرم Pulse SaaS',
    description: 'وب اپلیکیشن چندمستاجره برای مدیریت تیم، پروژه و اتوماسیون فرایندها.',
    category: 'وب اپلیکیشن',
    image: projectThree,
    stack: ['React', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
];

export const stats: Stat[] = [
  { label: 'سال تجربه', value: 5, suffix: '+' },
  { label: 'پروژه موفق', value: 42, suffix: '+' },
  { label: 'مشتری راضی', value: 28, suffix: '+' },
  { label: 'فنجان قهوه', value: 980, suffix: '+' },
];

export const testimonials: Testimonial[] = [
  { name: 'سارا محمدی', role: 'مدیر محصول', quote: 'رامتین محصول ما را با کیفیتی فراتر از انتظار و جزئیات عالی تحویل داد.' },
  { name: 'علی رضایی', role: 'Founder', quote: 'ترکیب طراحی، سرعت توسعه و دقت فنی باعث شد پروژه بدون اصطکاک جلو برود.' },
  { name: 'نرگس کریمی', role: 'Marketing Lead', quote: 'وب‌سایت جدید نرخ تبدیل ما را به شکل محسوسی بهتر کرد.' },
];

export const blogPosts: BlogPost[] = [
  { title: 'چطور یک Design System قابل رشد بسازیم؟', excerpt: 'از توکن‌های طراحی تا کامپوننت‌های قابل استفاده مجدد در React.', date: '۲۱ خرداد ۱۴۰۵', tag: 'Frontend' },
  { title: 'معماری تمیز در پروژه‌های Node.js', excerpt: 'لایه‌بندی، تست‌پذیری و جداسازی وابستگی‌ها برای تیم‌های محصول.', date: '۹ تیر ۱۴۰۵', tag: 'Backend' },
  { title: 'بهینه‌سازی Core Web Vitals', excerpt: 'راهکارهای عملی برای کاهش زمان بارگذاری و افزایش تجربه کاربری.', date: '۲۷ تیر ۱۴۰۵', tag: 'Performance' },
];

export const pricingPlans: PricingPlan[] = [
  { name: 'Starter', price: '۲۵ میلیون', description: 'مناسب سایت معرفی حرفه‌ای', features: ['طراحی اختصاصی', '۳ صفحه اصلی', 'SEO پایه', 'تحویل ۱۰ روزه'] },
  {
    name: 'Professional',
    price: '۶۵ میلیون',
    description: 'مناسب محصول و فروشگاه',
    features: ['UI/UX کامل', 'پنل مدیریت', 'اتصال API', 'بهینه‌سازی سرعت', 'پشتیبانی ۳۰ روزه'],
    highlighted: true,
  },
  { name: 'Enterprise', price: 'توافقی', description: 'مناسب سیستم‌های مقیاس‌پذیر', features: ['معماری اختصاصی', 'CI/CD', 'مانیتورینگ', 'SLA و پشتیبانی'] },
];

export const faqs: FaqItem[] = [
  { question: 'مدت زمان طراحی و توسعه چقدر است؟', answer: 'برای سایت‌های معرفی ۷ تا ۱۴ روز و برای محصولات پیچیده بر اساس دامنه پروژه زمان‌بندی دقیق ارائه می‌شود.' },
  { question: 'آیا پروژه‌ها Responsive هستند؟', answer: 'بله، تمام صفحات برای دسکتاپ، لپ‌تاپ، تبلت و موبایل به‌صورت کامل بهینه می‌شوند.' },
  { question: 'بعد از تحویل پشتیبانی دارید؟', answer: 'بله، بسته به پلن انتخابی پشتیبانی فنی، اصلاحات و راهنمای توسعه ارائه می‌شود.' },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: FaLinkedin },
  { label: 'Telegram', href: 'https://t.me/', icon: FaTelegram },
  { label: 'Instagram', href: 'https://instagram.com/', icon: FaInstagram },
  { label: 'Email', href: 'mailto:hello@ramtinzand.dev', icon: Code2 },
];
