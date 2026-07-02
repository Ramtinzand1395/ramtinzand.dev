import { ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";

import img from "../assets/collectionbrand.avif";

export function CollectionBanner() {
  return (
    <section className="bg-white px-4 py-8 sm:px-6">
      <Reveal>
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-white shadow-luxury lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-sm font-bold text-gold">کالکشن جدید</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
              روتین شبانه رز و پپتاید
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
              ترکیبی از آبرسانی عمیق، آرام‌سازی پوست و ترمیم سد دفاعی برای صبحی
              روشن‌تر.
            </p>
            <a
              href="#فروشگاه"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-gold hover:text-white"
            >
              خرید کالکشن
              <ArrowLeft size={18} />
            </a>
          </div>
          <div className="min-h-[22rem]">
            <img
              src={img}
              alt="کالکشن جدید مراقبت پوست لونرا"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
