import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Star } from "lucide-react";
import { products } from "../data/beauty";

import img from "../assets/آرایش.avif";


export function Hero() {
  const product = products[0];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-porcelain bg-soft-radial pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm font-semibold text-ink/70 shadow-sm backdrop-blur-xl">
            <Sparkles size={16} className="text-gold" />
            فرمول‌های پاک، نتیجه محسوس
          </span>
          <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.12] text-ink sm:text-6xl lg:text-7xl">
            زیبایی طبیعی خود را آشکار کنید
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-ink/68 sm:text-lg">
            محصولات مراقبت پوست و آرایشی ممتاز، ساخته‌شده با ترکیبات باکیفیت برای پوستی سالم، درخشان و آرام.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="primary-button" href="#فروشگاه">
              خرید کنید
              <ArrowLeft size={18} />
            </a>
            <a className="secondary-button" href="#دسته‌بندی‌ها">
              مشاهده کالکشن
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {["۹۸٪ رضایت", "ارسال سریع", "اصالت کالا"].map((item) => (
              <div key={item} className="rounded-3xl border border-white/70 bg-white/55 p-4 text-center shadow-sm backdrop-blur-xl">
                <p className="text-sm font-bold text-ink">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-luxury sm:rounded-[2.5rem]">
            <img
              src={img}
              alt="مدل زیبایی با آرایش لوکس و پوست درخشان"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/24 via-transparent to-white/12" />
          </div>

          <motion.article
            className="absolute bottom-5 right-5 w-[min(82%,21rem)] rounded-[1.7rem] border border-white/70 bg-white/65 p-4 shadow-luxury backdrop-blur-2xl sm:-right-7 sm:bottom-10"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <div className="flex gap-4">
              <img src={product.image} alt={product.name} className="h-24 w-24 rounded-3xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-sm font-bold text-gold">
                  <Star size={15} fill="currentColor" />
                  {product.rating}
                </div>
                <h2 className="mt-2 text-base font-bold leading-6 text-ink">{product.name}</h2>
                <p className="mt-1 text-sm font-semibold text-ink/62">{product.price}</p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
