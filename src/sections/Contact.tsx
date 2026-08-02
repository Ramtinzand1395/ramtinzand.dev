import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import type { FormEvent } from 'react';
import { fadeUp } from '../animations/variants';
import { GlassCard } from '../components/GlassCard';
import { Section } from '../components/Section';
import { siteConfig } from '../constants/site';

const fields = [
  { id: 'name', label: 'نام', type: 'text' },
  { id: 'email', label: 'ایمیل', type: 'email' },
  { id: 'subject', label: 'موضوع', type: 'text' },
];

export const Contact = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject') || 'درخواست همکاری');
    const body = `نام: ${data.get('name')}\nایمیل: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Section id="contact" eyebrow="Contact" title="برای شروع پروژه آماده‌ای؟" description="چند خط درباره ایده یا نیازت بنویس تا مسیر همکاری، زمان و پیشنهاد فنی را مشخص کنیم.">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-3xl">
        <GlassCard>
          <form className="grid gap-5" aria-label="فرم تماس" onSubmit={handleSubmit}>
            {fields.map((field) => (
              <label key={field.id} className="grid gap-2 text-sm text-white/70" htmlFor={field.id}>
                {field.label}
                <input id={field.id} name={field.id} type={field.type} required className="focus-ring rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-white transition-all duration-500 placeholder:text-white/30 focus:border-primary/50" placeholder={`${field.label} خود را وارد کنید`} />
              </label>
            ))}
            <label className="grid gap-2 text-sm text-white/70" htmlFor="message">
              پیام
              <textarea id="message" name="message" rows={6} required className="focus-ring resize-none rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-white transition-all duration-500 placeholder:text-white/30 focus:border-primary/50" placeholder="درباره پروژه بنویسید..." />
            </label>
            <button type="submit" className="focus-ring inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-primary via-accent to-secondary px-6 py-4 font-bold text-ink shadow-[0_0_45px_rgba(0,229,255,.24)] transition-all duration-500 hover:scale-[1.02]">
              <Send size={18} />
              ارسال پیام
            </button>
            <p className="text-center text-xs leading-6 text-white/40">
              با ارسال فرم، پیام شما مستقیماً به ایمیل {siteConfig.email} ارسال می‌شود.
            </p>
          </form>
        </GlassCard>
      </motion.div>
    </Section>
  );
};
