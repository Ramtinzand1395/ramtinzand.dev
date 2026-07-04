import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { fadeUp } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { testimonials } from '../data/portfolio';

export const Testimonials = () => {
  const [emblaRef] = useEmblaCarousel({ direction: 'rtl', loop: true, align: 'center' });

  return (
    <Section id="testimonials" eyebrow="Testimonials" title="اعتماد مشتریان و تیم‌های محصول" description="بازخوردهایی از همکاری‌هایی که با تمرکز روی کیفیت و نتیجه انجام شده‌اند.">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5">
          {testimonials.map((item) => (
            <div key={item.name} className="min-w-0 flex-[0_0_88%] md:flex-[0_0_48%] lg:flex-[0_0_32%]">
              <GlassCard className="h-full">
                <Quote className="mb-5 text-primary" size={34} />
                <p className="leading-8 text-white/68">«{item.quote}»</p>
                <div className="mt-8">
                  <strong className="text-white">{item.name}</strong>
                  <p className="mt-1 text-sm text-primary">{item.role}</p>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};
