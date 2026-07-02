import { ArrowLeft } from "lucide-react";
import { tips } from "../data/beauty";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function BeautyTips() {
  return (
    <section className="section bg-white">
      <SectionHeading
        eyebrow="مجله لونرا"
        title="نکات کوتاه برای انتخاب‌های بهتر"
        text="محتوا به فروش کمک می‌کند، اما مهم‌تر از آن به مشتری حس مشاوره تخصصی می‌دهد."
      />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3">
        {tips.map((tip, index) => (
          <Reveal key={tip.title} delay={index * 0.05}>
            <article className="group overflow-hidden rounded-[1.75rem] border border-beige/60 bg-porcelain shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-luxury">
              <div className="aspect-[1.35] overflow-hidden">
                <img src={tip.image} alt={tip.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-6">
                <p className="text-sm font-bold text-gold">{tip.category}</p>
                <h3 className="mt-3 text-xl font-bold leading-8 text-ink">{tip.title}</h3>
                <a href="#خبرنامه" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink transition hover:text-gold">
                  خواندن مقاله
                  <ArrowLeft size={17} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
