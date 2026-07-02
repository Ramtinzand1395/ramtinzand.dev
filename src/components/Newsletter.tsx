import { ArrowLeft, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

export function Newsletter() {
  return (
    <section id="خبرنامه" className="bg-white px-4 py-20 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-beige/70 bg-porcelain p-7 text-center shadow-luxury sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-gold shadow-sm">
            <Mail size={24} />
          </span>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-ink sm:text-5xl">نکات زیبایی و پیشنهادهای اختصاصی</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-ink/62">
            ایمیل خود را وارد کنید تا زودتر از کالکشن‌ها، تخفیف‌های محدود و راهنمای روتین‌ها باخبر شوید.
          </p>
          <form className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-[1.35rem] bg-white p-2 shadow-sm sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              ایمیل
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="ایمیل شما"
              className="min-h-12 flex-1 rounded-full border border-transparent bg-transparent px-5 text-right text-sm text-ink outline-none placeholder:text-ink/38 focus:border-beige"
            />
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              دریافت پیشنهادها
              <ArrowLeft size={18} />
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
