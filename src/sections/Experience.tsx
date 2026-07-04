import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { timeline } from '../data/portfolio';

export const Experience = () => (
  <Section id="experience" eyebrow="Experience Timeline" title="مسیر تجربه و رشد حرفه‌ای" description="تمرکز من همیشه روی ترکیب کیفیت مهندسی، زیبایی بصری و ارزش واقعی برای کسب‌وکار بوده است.">
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative mx-auto max-w-4xl">
      <div className="absolute right-5 top-0 h-full w-px bg-gradient-to-b from-primary via-secondary to-pink" />
      {timeline.map((item) => (
        <motion.div key={item.title} variants={fadeUp} className="relative mb-6 pr-14">
          <span className="absolute right-2 top-8 h-7 w-7 rounded-full border-4 border-ink bg-primary shadow-[0_0_30px_#00e5ff]" />
          <GlassCard>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <span className="rounded-full bg-secondary/20 px-4 py-1 text-sm text-primary">{item.year}</span>
            </div>
            <p className="mt-2 text-sm text-accent">{item.company}</p>
            <p className="mt-4 leading-8 text-white/62">{item.description}</p>
          </GlassCard>
        </motion.div>
      ))}
    </motion.div>
  </Section>
);
