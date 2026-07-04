import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import { fadeUp } from '../animations/variants';
import { cn } from '../utils/cn';

type SectionProps = PropsWithChildren<{
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}>;

export const Section = ({ id, eyebrow, title, description, className, children }: SectionProps) => (
  <section id={id} className={cn('relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8', className)}>
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-120px' }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-medium text-primary shadow-[0_0_30px_rgba(0,229,255,.16)]">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-white/62">{description}</p> : null}
    </motion.div>
    {children}
  </section>
);
