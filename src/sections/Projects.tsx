import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, 
  // Github, 
  X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { projects } from '../data/portfolio';
import type { Project } from '../types/portfolio';
import { cn } from '../utils/cn';

const filters = ['همه', 'وب اپلیکیشن', 'فروشگاه'] as const;
type Filter = (typeof filters)[number];

export const Projects = () => {
  const [filter, setFilter] = useState<Filter>('همه');
  const [selected, setSelected] = useState<Project | null>(null);
  const filteredProjects = useMemo(() => (filter === 'همه' ? projects : projects.filter((project) => project.category === filter)), [filter]);

  return (
    <Section id="projects" eyebrow="Featured Projects" title="نمونه‌کارهای منتخب" description="گزیده‌ای از پروژه‌های واقعی که با تمرکز بر سرعت، تجربه کاربری و کیفیت تولید طراحی و توسعه داده‌ام. برای دیدن جزئیات هر پروژه روی کارت آن کلیک کنید.">
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn('focus-ring rounded-2xl border border-white/10 px-5 py-2 text-sm transition-all duration-500', filter === item ? 'bg-primary text-ink shadow-[0_0_35px_rgba(0,229,255,.28)]' : 'bg-white/5 text-white/70 hover:text-primary')}
          >
            {item}
          </button>
        ))}
      </div>
      <motion.div layout variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <GlassCard key={project.id} layout variants={fadeUp} className="group p-4">
              <button type="button" onClick={() => setSelected(project)} className="focus-ring block w-full rounded-3xl text-right">
                <img src={project.image} alt={`تصویر پروژه ${project.title}`} className="h-56 w-full rounded-3xl object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
              </button>
              <div className="p-3">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/7 px-3 py-1 text-xs text-primary">{tech}</span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  {/* <a href={project.github} className="focus-ring inline-flex items-center gap-2 rounded-2xl bg-white/7 px-4 py-2 text-sm text-white/70 hover:text-primary"><Github size={16} /> GitHub</a> */}
                  <a href={project.demo} className="focus-ring inline-flex items-center gap-2 rounded-2xl bg-primary/15 px-4 py-2 text-sm text-primary"><ExternalLink size={16} /> Demo</a>
                </div>
              </div>
            </GlassCard>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selected ? (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-black/65 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
            <GlassCard className="max-w-2xl">
              <button type="button" onClick={() => setSelected(null)} className="focus-ring mb-4 grid h-10 w-10 place-items-center rounded-2xl bg-white/8 text-white"><X size={18} /></button>
              <img src={selected.image} alt={`نمای بزرگ ${selected.title}`} className="rounded-3xl" />
              <h3 className="mt-6 text-2xl font-bold text-white">{selected.title}</h3>
              <p className="mt-3 leading-8 text-white/62">{selected.description}</p>
            </GlassCard>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  );
};
