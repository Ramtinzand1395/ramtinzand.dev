import { motion } from 'framer-motion';
import type { ComponentPropsWithoutRef, PropsWithChildren } from 'react';
import { cn } from '../utils/cn';

type GlassCardProps = PropsWithChildren<ComponentPropsWithoutRef<typeof motion.div>>;

export const GlassCard = ({ className, children, ...props }: GlassCardProps) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.01 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    className={cn(
      'glass gradient-border rounded-[2rem] p-6 transition-shadow duration-500 hover:shadow-[0_0_55px_rgba(0,229,255,.18)]',
      className,
    )}
    {...props}
  >
    {children}
  </motion.div>
);
