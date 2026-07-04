import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/Section';
import { faqs } from '../data/portfolio';
import { cn } from '../utils/cn';

export const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="سوالات متداول" description="اگر سوال بیشتری دارید، از بخش تماس پیام بفرستید تا دقیق‌تر راهنمایی کنم.">
      <div className="mx-auto grid max-w-4xl gap-4">
        {faqs.map((faq, index) => (
          <div key={faq.question} className="glass gradient-border rounded-3xl">
            <button type="button" onClick={() => setOpen(open === index ? -1 : index)} className="focus-ring flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-right">
              <span className="font-bold text-white">{faq.question}</span>
              <ChevronDown className={cn('shrink-0 text-primary transition-transform duration-500', open === index && 'rotate-180')} size={20} />
            </button>
            <AnimatePresence initial={false}>
              {open === index ? (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-5 leading-8 text-white/62">{faq.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
};
