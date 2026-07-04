import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { skills } from '../data/portfolio';

export const Skills = () => (
  <Section id="skills" eyebrow="مهارت‌ها" title="تکنولوژی‌هایی که با آن‌ها محصول می‌سازم" description="هر مهارت با تجربه عملی در پروژه‌های واقعی، معماری قابل نگهداری و توجه به Performance همراه است.">
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {skills.map((skill) => {
        const Icon = skill.icon;
        return (
          <GlassCard key={skill.name} variants={fadeUp} className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-2xl text-primary shadow-[0_0_28px_rgba(0,229,255,.14)]">
                <Icon />
              </div>
              <span className="text-sm font-bold text-accent">{skill.level}%</span>
            </div>
            <h3 className="font-bold text-white">{skill.name}</h3>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-l from-primary via-accent to-secondary shadow-[0_0_20px_rgba(0,229,255,.45)]"
              />
            </div>
          </GlassCard>
        );
      })}
    </motion.div>
  </Section>
);
