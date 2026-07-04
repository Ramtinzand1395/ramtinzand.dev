import { motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { blogPosts } from '../data/portfolio';

export const BlogPreview = () => (
  <Section id="blog" eyebrow="Blog Preview" title="یادداشت‌هایی درباره توسعه مدرن وب" description="چند مقاله کوتاه درباره تجربه، معماری و بهینه‌سازی محصول.">
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-5 lg:grid-cols-3">
      {blogPosts.map((post) => (
        <GlassCard key={post.title} variants={fadeUp}>
          <span className="rounded-full bg-pink/10 px-3 py-1 text-xs text-pink">{post.tag}</span>
          <h3 className="mt-5 text-xl font-bold leading-8 text-white">{post.title}</h3>
          <p className="mt-3 text-sm leading-7 text-white/58">{post.excerpt}</p>
          <div className="mt-6 flex items-center justify-between text-sm text-white/45">
            <span>{post.date}</span>
            <ArrowUpLeft size={18} className="text-primary" />
          </div>
        </GlassCard>
      ))}
    </motion.div>
  </Section>
);
