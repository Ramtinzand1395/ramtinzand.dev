import {
  Code2,
  LayoutDashboard,
  ServerCog,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  FaDocker,
  FaGithub,
  // FaGraphql,
  FaInstagram,
  FaLinkedin,
  FaNodeJs,
  FaReact,
  FaTelegram,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import projectOne from "../assets/kermanatari-project.png";
import projectTwo from "../assets/gym-project.png";
import projectThree from "../assets/lura-project.png";
import projectFour from "../assets/dentall-project.png";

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
} from "../types/portfolio";

export const technologies: TechItem[] = [
  { name: "React", icon: FaReact },
  { name: "Next", icon: SiNextdotjs },
  { name: "Node", icon: FaNodeJs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: FaDocker },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind", icon: SiTailwindcss },
  // { name: 'GraphQL', icon: FaGraphql },
];

export const skills: Skill[] = [
  { name: "React", icon: FaReact, level: 96, category: "frontend" },
  { name: "Next.js", icon: SiNextdotjs, level: 91, category: "frontend" },
  { name: "TypeScript", icon: SiTypescript, level: 94, category: "frontend" },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    level: 95,
    category: "frontend",
  },
  { name: "Node.js", icon: FaNodeJs, level: 90, category: "backend" },
  { name: "Express", icon: SiExpress, level: 88, category: "backend" },
  { name: "MongoDB", icon: SiMongodb, level: 86, category: "database" },
  { name: "PostgreSQL", icon: SiPostgresql, level: 84, category: "database" },
  { name: "Docker", icon: FaDocker, level: 78, category: "devops" },
  // { name: 'GraphQL', icon: FaGraphql, level: 82, category: 'backend' },
];

export const timeline: TimelineItem[] = [
  {
    year: "۱۴۰۰",
    title: "شروع مسیر حرفه‌ای Frontend",
    company: "پروژه‌های محصول محور",
    description:
      "طراحی رابط‌های واکنش‌گرا با تمرکز روی تجربه کاربری، سرعت و انیمیشن‌های نرم.",
  },
  {
    year: "۱۴۰۱",
    title: "توسعه بک‌اند و API",
    company: "سیستم‌های مقیاس‌پذیر",
    description:
      "پیاده‌سازی REST و GraphQL، احراز هویت امن و معماری ماژولار با Node.js.",
  },
  {
    year: "۱۴۰۳",
    title: "Full Stack Product Engineer",
    company: "استارتاپ‌ها و برندها",
    description:
      "ساخت محصول کامل از طراحی تا توسعه، مانیتورینگ، بهینه‌سازی و تحویل نهایی.",
  },
];

export const services: Service[] = [
  {
    title: "طراحی سایت",
    description: "وب‌سایت‌های سریع، مدرن و قابل توسعه با رابط کاربری ممتاز.",
    icon: Sparkles,
  },
  {
    title: "فروشگاه اینترنتی",
    description: "تجربه خرید روان، پنل سفارشات و پرداخت امن برای رشد فروش.",
    icon: ShoppingBag,
  },
  {
    title: "پنل مدیریت",
    description: "داشبوردهای تحلیلی، مدیریت کاربران و جریان‌های عملیاتی دقیق.",
    icon: LayoutDashboard,
  },
  {
    title: "API Development",
    description: "طراحی API امن، مستند، تست‌پذیر و آماده مقیاس‌پذیری.",
    icon: ServerCog,
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Kerman Atari | فروشگاه آنلاین بازی‌های پلی‌استیشن",
    description:
      "Kerman Atari یک فروشگاه اینترنتی تخصصی برای خرید بازی‌ها، اکانت‌ها و اشتراک‌های پلی‌استیشن است که با تمرکز بر سرعت، تجربه کاربری و مدیریت آسان فروشگاه توسعه داده شده است. این پروژه علاوه بر رابط کاربری مدرن و ریسپانسیو، دارای پنل مدیریتی کامل برای مدیریت محصولات، سفارش‌ها، کاربران و محتوای سایت است.",
    category: "فروشگاه",
    image: projectOne,
    stack: [
      "Next.js 14",
      "Tailwind CSS",
      "Framer Motion",
      "Mongoose",
      "NextAuth",
      "TypeScript",
    ],
    github: "https://github.com/",
    demo: "https://kerman-next14-downgrid.vercel.app",
  },
  {
    id: 2,
    title: "FitPro | وب‌سایت باشگاه بدنسازی",
    description:
      "FitPro یک وب‌سایت مدرن برای باشگاه‌های بدنسازی و مربیان ورزشی است که با تمرکز بر تجربه کاربری، سرعت بالا و طراحی مینیمال توسعه داده شده است. این پروژه با رابط کاربری روان، انیمیشن‌های جذاب و طراحی ریسپانسیو، اطلاعات خدمات، برنامه‌های تمرینی و بخش‌های معرفی باشگاه را به شکلی حرفه‌ای در اختیار کاربران قرار می‌دهد.",
    category: "وب اپلیکیشن",
    image: projectTwo,
    stack: ["React.js", "Node.js", "MongoDB", "Framer Motion"],
    github: "https://github.com/",
    demo: "https://fit-pro-eta-lake.vercel.app",
  },
  {
    id: 3,
    title: "Lunera | فروشگاه محصولات آرایشی و بهداشتی",
    description:
      "طراحی و توسعه یک وب‌سایت مدرن برای برند آرایشی Lunéra با هدف ایجاد یک تجربه دیجیتال لوکس و جذاب برای کاربران. این پروژه با تمرکز بر هویت بصری مینیمال، نمایش حرفه‌ای محصولات، ساختار کاربرپسند و طراحی ریسپانسیو برای تمامی دستگاه‌ها اجرا شده است.",
    category: "وب اپلیکیشن",
    image: projectThree,
    stack: ["React", "Modern UI Architecture", "Responsive Design"],
    github: "https://github.com/",
    demo: "https://lunera-cosmetics.vercel.app",
  },
  {
    id: 4,
    title: "Dental Lux | کلینیک دندان‌پزشکی",
    description:
      "طراحی و توسعه یک وب‌سایت حرفه‌ای برای کلینیک دندان‌پزشکی Dental Lux با هدف ایجاد یک حضور دیجیتال مدرن، افزایش اعتماد بیماران و ارائه خدمات دندان‌پزشکی به شکلی جذاب و ساده. این پروژه با تمرکز روی طراحی لوکس و پزشکی، تجربه کاربری روان و ساختار مناسب برای جذب مراجعه‌کنندگان طراحی شده است. رابط کاربری با ترکیب فضای سفید، المان‌های پزشکی و طراحی مینیمال، حس اعتماد، تخصص و کیفیت را به کاربران منتقل می‌کند.",
    category: "وب اپلیکیشن",
    image: projectFour,
    stack: ["React", "Modern UI Architecture", "Responsive Design"],
    github: "https://github.com/",
    demo: "https://dentallux-six.vercel.app",
  },
];

export const stats: Stat[] = [
  { label: "سال تجربه", value: 5, suffix: "+" },
  { label: "پروژه موفق", value: 42, suffix: "+" },
  { label: "مشتری راضی", value: 28, suffix: "+" },
  { label: "فنجان قهوه", value: 980, suffix: "+" },
];

export const testimonials: Testimonial[] = [
  {
    name: "سارا محمدی",
    role: "مدیر محصول",
    quote:
      "رامتین محصول ما را با کیفیتی فراتر از انتظار و جزئیات عالی تحویل داد.",
  },
  {
    name: "علی رضایی",
    role: "Founder",
    quote:
      "ترکیب طراحی، سرعت توسعه و دقت فنی باعث شد پروژه بدون اصطکاک جلو برود.",
  },
  {
    name: "نرگس کریمی",
    role: "Marketing Lead",
    quote: "وب‌سایت جدید نرخ تبدیل ما را به شکل محسوسی بهتر کرد.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "چطور یک Design System قابل رشد بسازیم؟",
    excerpt: "از توکن‌های طراحی تا کامپوننت‌های قابل استفاده مجدد در React.",
    date: "۲۱ خرداد ۱۴۰۵",
    tag: "Frontend",
  },
  {
    title: "معماری تمیز در پروژه‌های Node.js",
    excerpt: "لایه‌بندی، تست‌پذیری و جداسازی وابستگی‌ها برای تیم‌های محصول.",
    date: "۹ تیر ۱۴۰۵",
    tag: "Backend",
  },
  {
    title: "بهینه‌سازی Core Web Vitals",
    excerpt: "راهکارهای عملی برای کاهش زمان بارگذاری و افزایش تجربه کاربری.",
    date: "۲۷ تیر ۱۴۰۵",
    tag: "Performance",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "۲۵ میلیون",
    description: "مناسب سایت معرفی حرفه‌ای",
    features: ["طراحی اختصاصی", "۳ صفحه اصلی", "SEO پایه", "تحویل ۱۰ روزه"],
  },
  {
    name: "Professional",
    price: "۶۵ میلیون",
    description: "مناسب محصول و فروشگاه",
    features: [
      "UI/UX کامل",
      "پنل مدیریت",
      "اتصال API",
      "بهینه‌سازی سرعت",
      "پشتیبانی ۳۰ روزه",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "توافقی",
    description: "مناسب سیستم‌های مقیاس‌پذیر",
    features: ["معماری اختصاصی", "CI/CD", "مانیتورینگ", "SLA و پشتیبانی"],
  },
];

export const faqs: FaqItem[] = [
  {
    question: "مدت زمان طراحی و توسعه چقدر است؟",
    answer:
      "برای سایت‌های معرفی ۷ تا ۱۴ روز و برای محصولات پیچیده بر اساس دامنه پروژه زمان‌بندی دقیق ارائه می‌شود.",
  },
  {
    question: "آیا پروژه‌ها Responsive هستند؟",
    answer:
      "بله، تمام صفحات برای دسکتاپ، لپ‌تاپ، تبلت و موبایل به‌صورت کامل بهینه می‌شوند.",
  },
  {
    question: "بعد از تحویل پشتیبانی دارید؟",
    answer:
      "بله، بسته به پلن انتخابی پشتیبانی فنی، اصلاحات و راهنمای توسعه ارائه می‌شود.",
  },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: FaLinkedin },
  { label: "Telegram", href: "https://t.me/", icon: FaTelegram },
  { label: "Instagram", href: "https://instagram.com/", icon: FaInstagram },
  { label: "Email", href: "mailto:ramtinzand.dev@gmail.com", icon: Code2 },
];
