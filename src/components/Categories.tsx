import { categories } from "../data/beauty";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Categories() {
  return (
    <section id="دسته‌بندی‌ها" className="section bg-white">
      <SectionHeading
        eyebrow="دسته‌بندی‌های منتخب"
        title="هر روتین زیبایی، یک شروع لطیف می‌خواهد"
        text="از مراقبت روزانه تا هدیه‌های خاص، مجموعه‌ها برای انتخاب سریع و دقیق طراحی شده‌اند."
      />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {categories.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 0.04}>
              <a href="#فروشگاه" className="group block overflow-hidden rounded-[1.75rem] bg-porcelain shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-luxury">
                <div className="relative aspect-[1.45] overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/42 to-transparent" />
                  <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/75 text-gold backdrop-blur-xl">
                    <Icon size={22} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink/60">{item.description}</p>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
