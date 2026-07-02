import {
  BadgeCheck,
  Flower2,
  Gift,
  Heart,
  Leaf,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Truck,
  WandSparkles,
} from "lucide-react";

import img1 from "../assets/مراقبت پوست.avif";
import img2 from "../assets/مراقبت مو.avif";
import img3 from "../assets/مراقبت بدن.avif";
import img4 from "../assets/گالری1.avif";
import img5 from "../assets/گالری2.avif";
import img6 from "../assets/گالری3.avif";
import img7 from "../assets/گالری4.avif";
import img8 from "../assets/گالری5.avif";
import img9 from "../assets/گالری6.avif";
import img10 from "../assets/کرم مرطوب‌کننده رز گولد.avif";
import img11 from "../assets/عطر.avif";
import img12 from "../assets/عطر پوست نوا.avif";
import img13 from "../assets/سرم درخشان‌کننده لومیا.avif";
import img14 from "../assets/روتین پنج دقیقه‌ای برای درخشش صبحگاهی.avif";
import img15 from "../assets/رژ لب مخملی سولئا.avif";
import img16 from "../assets/چطور پوست دهیدراته را تشخیص دهیم؟.avif";
import img17 from "../assets/انتخاب رنگ لب مناسب پوست‌های روشن تا گندمی.avif";
import img18 from "../assets/آرایش.avif";
import img19 from "../assets/ست هدیه.avif";

export const brand = {
  name: "لونرا | محصولات آرایشی و بهداشتی",
  tagline: "زیبایی آرام، اثرگذار و ماندگار",
};

export const navLinks = [
  { label: "خانه", href: "#home" },
  { label: "فروشگاه", href: "#فروشگاه" },
  { label: "دسته‌بندی‌ها", href: "#دسته‌بندی‌ها" },
  { label: "درباره ما", href: "#درباره ما" },
  { label: "نظرات", href: "#نظرات" },
  { label: "تماس", href: "#تماس" },
];

export const categories = [
  {
    title: "مراقبت پوست",
    description: "سرم، کرم و روتین‌های روزانه",
    icon: Sparkles,
    image:  img1 ,
  },
  {
    title: "آرایش",
    description: "رنگ‌های نرم، ماندگاری حرفه‌ای",
    icon: Palette,
    image:  img18 ,
  },
  {
    title: "مراقبت مو",
    description: "درخشش، لطافت و تغذیه عمیق",
    icon: WandSparkles,
    image:  img2 ,
  },
  {
    title: "مراقبت بدن",
    description: "بافت‌های ابریشمی برای پوست",
    icon: Flower2,
    image:  img3 ,
  },
  {
    title: "عطر",
    description: "امضاهای لطیف و لوکس",
    icon: SprayCan,
    image:  img11 ,
  },
  {
    title: "ست هدیه",
    description: "انتخاب‌های آماده برای لحظه‌های خاص",
    icon: Gift,
    image:  img19 ,
  },
];

export const products = [
  {
    name: "سرم درخشان‌کننده لومیا",
    price: "۲٬۴۸۰٬۰۰۰ تومان",
    rating: "۴.۹",
    badge: "پرفروش",
    image:  img13 ,
  },
  {
    name: "کرم مرطوب‌کننده رز کلود",
    price: "۱٬۹۸۰٬۰۰۰ تومان",
    rating: "۴.۸",
    badge: "انتخاب سردبیر",
    image:  img10 ,
  },
  {
    name: "رژ لب مخملی سولئا",
    price: "۱٬۲۹۰٬۰۰۰ تومان",
    rating: "۴.۷",
    badge: "جدید",
    image:  img14 ,
  },
  {
    name: "عطر پوست نوا",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    rating: "۴.۹",
    badge: "لوکس",
    image:  img12 ,
  },
];

export const promises = [
  {
    title: "ترکیبات طبیعی",
    text: "فرمول‌های تمیز و سازگار با پوست",
    icon: Leaf,
  },
  {
    title: "بدون تست حیوانی",
    text: "زیبایی اخلاقی با استانداردهای جهانی",
    icon: Heart,
  },
  { title: "ارسال سریع", text: "بسته‌بندی امن و ارسال فوری", icon: Truck },
  {
    title: "کیفیت ممتاز",
    text: "کنترل کیفیت دقیق در هر مرحله",
    icon: BadgeCheck,
  },
];

export const reviews = [
  {
    name: "نگار رضایی",
    role: "مشتری وفادار لونرا",
    text: "سرم لومیا از معدود محصولاتی بود که بعد از دو هفته واقعا حس شفافیت و آرامش روی پوست داد.",
  },
  {
    name: "مهسا کریمی",
    role: "میکاپ آرتیست",
    text: "بافت محصولات بسیار ظریف است و زیر آرایش سنگین نمی‌شود. تجربه خرید هم کاملا حرفه‌ای بود.",
  },
  {
    name: "سارا نیک‌پی",
    role: "علاقه‌مند اسکین‌کر",
    text: "بسته‌بندی، رایحه ملایم و نتیجه محصول حس یک برند بین‌المللی را منتقل می‌کند.",
  },
];

export const tips = [
  {
    title: "چطور پوست دهیدراته را تشخیص دهیم؟",
    category: "راهنمای پوست",
    image:  img16 ,
  },
  {
    title: "روتین پنج دقیقه‌ای برای درخشش صبحگاهی",
    category: "روتین روزانه",
    image:  img15 ,
  },
  {
    title: "انتخاب رنگ لب مناسب پوست‌های روشن تا گندمی",
    category: "آرایش",
    image:  img17 ,
  },
];

export const gallery = [
   img4 ,
   img5 ,
   img6 ,
   img7 ,
   img8 ,
   img9 ,
];

export const footerGroups = [
  {
    title: "فروشگاه",
    links: ["محصولات جدید", "پرفروش‌ها", "ست‌های هدیه", "پیشنهاد ویژه"],
  },
  {
    title: "پشتیبانی",
    links: ["پیگیری سفارش", "ارسال و تحویل", "بازگشت کالا", "پرسش‌های متداول"],
  },
  {
    title: "قوانین",
    links: ["حریم خصوصی", "شرایط استفاده", "اصالت کالا", "پرداخت امن"],
  },
];

export const trustIcons = [ShieldCheck, ShoppingBag, Sparkles];
