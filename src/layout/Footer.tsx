import { Mail } from 'lucide-react';
import { socialLinks } from '../data/portfolio';

export const Footer = () => (
  <footer className="relative border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
      <div className="text-center md:text-right">
        <p className="text-lg font-bold text-white">رامتین زند</p>
        <p className="mt-2 text-sm text-white/55">طراحی و توسعه محصولات دیجیتال مدرن با React و Node.js</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="focus-ring glass grid h-11 w-11 place-items-center rounded-2xl text-white/75 transition-all duration-500 hover:-translate-y-1 hover:text-primary hover:shadow-[0_0_30px_rgba(0,229,255,.18)]"
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
      <a href="mailto:ramtinzand.dev@gmail.comv" className="focus-ring inline-flex items-center gap-2 rounded-2xl text-sm text-white/65 hover:text-primary">
        <Mail size={16} />
       ramtinzand.dev@gmail.com
      </a>
    </div>
  </footer>
);
