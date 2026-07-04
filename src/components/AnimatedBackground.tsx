import { motion } from 'framer-motion';
import { useMouseGlow } from '../hooks/useMouseGlow';

export const AnimatedBackground = () => {
  const { x, y } = useMouseGlow();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink grid-bg">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(circle at ${x}% ${y}%, rgba(0,229,255,.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(124,58,237,.22), transparent 32%), radial-gradient(circle at 20% 80%, rgba(255,95,210,.14), transparent 30%)`,
        }}
      />
      {Array.from({ length: 18 }, (_, index) => (
        <motion.span
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-primary/60 shadow-[0_0_20px_#00e5ff]"
          style={{ right: `${(index * 17) % 100}%`, top: `${(index * 29) % 100}%` }}
          animate={{ y: [0, -26, 0], opacity: [0.2, 0.9, 0.2], scale: [1, 1.7, 1] }}
          transition={{ duration: 4 + (index % 5), repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <motion.div
        className="absolute right-[8%] top-[12%] h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[8%] left-[10%] h-80 w-80 rounded-full bg-secondary/25 blur-3xl"
        animate={{ y: [0, -35, 0], x: [0, 28, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};
