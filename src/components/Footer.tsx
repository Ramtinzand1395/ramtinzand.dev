import { Send } from "lucide-react";
import { footerGroups } from "../data/beauty";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer id="تماس" className="bg-ink px-4 py-14 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_1.8fr]">
        <div>
          <div className="[&_span]:text-white">
            <BrandMark />
          </div>
          <p className="mt-6 max-w-md text-sm leading-8 text-white/62">
            لونرا برای زنانی ساخته شده که زیبایی را در کیفیت، آرامش و انتخاب
            آگاهانه می‌بینند.
          </p>
          <div className="mt-6 flex gap-3">
            {[Send].map((Icon, index) => (
              <a
                key={index}
                href="#home"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/9 text-white/78 transition hover:bg-gold hover:text-white"
                aria-label="شبکه اجتماعی لونرا"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-bold text-white">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#home"
                      className="text-sm text-white/58 transition hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© ۱۴۰۵ لونرا. تمام حقوق محفوظ است.</p>
        <p>پرداخت امن، ضمانت اصالت کالا و پشتیبانی ۷ روز هفته</p>
      </div>
    </footer>
  );
}
