import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { services } from '../data/portfolio';

export const Services = () => (
  <Section id="services" eyebrow="خدمات" title="راهکارهای کامل برای ساخت محصول دیجیتال" description="از طراحی Landing Page تا توسعه API و پنل مدیریت، همه چیز با کیفیت تولید و آماده رشد.">
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <GlassCard key={service.title} variants={fadeUp} className="min-h-64">
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary shadow-[0_0_35px_rgba(0,229,255,.16)]">
              <Icon size={26} />
            </div>
            <h3 className="text-xl font-bold text-white">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-white/58">{service.description}</p>
          </GlassCard>
        );
      })}
    </motion.div>
  </Section>
);
