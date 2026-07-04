import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GradientButton } from '../components/GradientButton';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { pricingPlans } from '../data/portfolio';
import { cn } from '../utils/cn';

export const Pricing = () => (
  <Section id="pricing" eyebrow="Pricing" title="پلن‌های همکاری شفاف و قابل توسعه" description="هر پلن بر اساس نیاز محصول قابل شخصی‌سازی است و با استانداردهای فنی تحویل داده می‌شود.">
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 lg:grid-cols-3">
      {pricingPlans.map((plan) => (
        <GlassCard key={plan.name} variants={fadeUp} className={cn('relative', plan.highlighted && 'shadow-[0_0_75px_rgba(0,229,255,.22)]')}>
          {plan.highlighted ? <span className="absolute left-6 top-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-ink">پیشنهادی</span> : null}
          <h3 className="text-2xl font-black text-white">{plan.name}</h3>
          <p className="mt-3 text-white/58">{plan.description}</p>
          <div className="mt-7 text-3xl font-black text-primary">{plan.price}</div>
          <ul className="mt-7 grid gap-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                <Check size={18} className="text-accent" />
                {feature}
              </li>
            ))}
          </ul>
          <GradientButton href="#contact" variant={plan.highlighted ? 'primary' : 'ghost'} className="mt-8 w-full">
            انتخاب پلن
          </GradientButton>
        </GlassCard>
      ))}
    </motion.div>
  </Section>
);
