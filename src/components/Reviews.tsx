import { Star } from "lucide-react";
import { reviews } from "../data/beauty";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Reviews() {
  return (
    <section id="نظرات" className="section bg-porcelain bg-soft-radial">
      <SectionHeading eyebrow="صدای مشتریان" title="تجربه‌هایی که اعتماد می‌سازند" />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index * 0.06}>
            <article className="h-full rounded-[1.8rem] border border-white/70 bg-white/58 p-7 shadow-luxury backdrop-blur-2xl">
              <div className="flex gap-1 text-gold" aria-label="امتیاز پنج از پنج">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 text-base leading-8 text-ink/72">«{review.text}»</p>
              <div className="mt-8 border-t border-beige/70 pt-5">
                <h3 className="font-bold text-ink">{review.name}</h3>
                <p className="mt-1 text-sm text-ink/52">{review.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
