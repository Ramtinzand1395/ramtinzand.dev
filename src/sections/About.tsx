import { motion } from 'framer-motion';
import profile from '../assets/profile.svg';
import { fadeUp, staggerContainer } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { timeline } from '../data/portfolio';

export const About = () => (
  <Section
    id="about"
    eyebrow="درباره من"
    title="از ایده تا محصول، با نگاه مهندسی و طراحی"
    description="من روی ساخت محصولاتی کار می‌کنم که هم از نظر فنی پایدار هستند و هم از نظر بصری حس اعتماد، سرعت و کیفیت ممتاز منتقل می‌کنند."
  >
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <GlassCard variants={fadeUp} className="overflow-hidden">
        <img src={profile} alt="پرتره رامتین زند" className="mx-auto max-h-[430px] w-full rounded-3xl object-cover" loading="lazy" />
      </GlassCard>
      <GlassCard variants={fadeUp}>
        <p className="text-base leading-9 text-white/68">
          من رامتین زند هستم؛ برنامه‌نویس Full Stack که بین طراحی محصول، توسعه فرانت‌اند و ساخت بک‌اند قابل اعتماد پل می‌زنم. هدفم ساخت تجربه‌هایی است که کاربر از لمس اول حس کیفیت و سادگی را دریافت کند.
        </p>
        <div className="mt-8 grid gap-4">
          {timeline.map((item) => (
            <div key={item.year} className="relative rounded-3xl border border-white/10 bg-white/[.03] p-5">
              <span className="absolute -right-2 top-6 h-4 w-4 rounded-full bg-primary shadow-[0_0_25px_#00e5ff]" />
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{item.year}</span>
                <strong className="text-white">{item.title}</strong>
              </div>
              <p className="text-sm text-accent">{item.company}</p>
              <p className="mt-2 text-sm leading-7 text-white/58">{item.description}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  </Section>
);
