import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle, Sparkles } from 'lucide-react';
import HeroIMG from '../assets/Hero.png';
import { fadeScale, fadeUp, staggerContainer } from '../animations/variants';
import { GradientButton } from '../components/GradientButton';
import { GlassCard } from '../components/GlassCard';
import { siteConfig } from '../constants/site';
import { technologies } from '../data/portfolio';

export const Hero = () => (
  <section id="home" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-16 pt-36 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="order-2 lg:order-1">
      <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm text-primary">
        <Sparkles size={16} />
        آماده ساخت تجربه‌های دیجیتال آینده‌نگر
      </motion.div>
      <motion.h1 variants={fadeUp} className="text-4xl font-black leading-[1.35] tracking-tight text-white sm:text-5xl lg:text-7xl">
        {siteConfig.name}
        <span className="mt-2 block bg-gradient-to-l from-primary via-accent to-pink bg-clip-text text-transparent">
          {siteConfig.title}
        </span>
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-9 text-white/68">
       توسعه‌دهنده فول‌استک با تخصص در React، Next.js و Node.js؛ طراح و توسعه‌دهنده وب‌سایت‌ها و وب‌اپلیکیشن‌های سریع، مقیاس‌پذیر و مدرن با رابط‌های کاربری چشم‌نواز.
      </motion.p>
      <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
        <GradientButton href="#contact">
          <MessageCircle size={18} />
          شروع همکاری
        </GradientButton>
        <GradientButton href="#projects" variant="ghost">
          مشاهده نمونه کارها
          <ArrowDown size={18} />
        </GradientButton>
      </motion.div>
      <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {technologies.map((tech) => {
          const Icon = tech.icon;
          return (
            <div key={tech.name} className="glass rounded-2xl px-3 py-3 text-center transition-all duration-500 hover:-translate-y-1 hover:text-primary">
              <Icon className="mx-auto mb-2 text-xl" />
              <span className="text-xs text-white/70">{tech.name}</span>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
    <motion.div variants={fadeScale} initial="hidden" animate="visible" className="order-1 lg:order-2">
      <GlassCard className="relative mx-auto max-w-md p-4">
        <motion.div
          className="absolute -right-8 top-16 h-24 w-24 rounded-3xl bg-primary/20 blur-xl"
          animate={{ scale: [1, 1.22, 1], rotate: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <img src={HeroIMG} alt="تصویر پروفایل رامتین زند" className="relative z-10 h-auto w-full rounded-[1.6rem]" loading="eager" />
        <div className="absolute bottom-8 left-8 z-20 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-xl">
          <p className="text-xs text-white/55">Specialized in</p>
          <p className="font-bold text-primary">React + Node.js</p>
        </div>
      </GlassCard>
    </motion.div>
  </section>
);
