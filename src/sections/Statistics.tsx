// import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { stats } from '../data/portfolio';

export const Statistics = () => (
  <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
    {stats.map((stat) => (
      <GlassCard key={stat.label} variants={fadeUp} className="text-center">
        <strong className="bg-gradient-to-l from-primary to-accent bg-clip-text text-4xl font-black text-transparent">
          {/* <CountUp end={stat.value} duration={2.4} enableScrollSpy scrollSpyOnce /> */}
          {stat.suffix}
        </strong>
        <p className="mt-3 text-sm text-white/58">{stat.label}</p>
      </GlassCard>
    ))}
  </motion.section>
);
