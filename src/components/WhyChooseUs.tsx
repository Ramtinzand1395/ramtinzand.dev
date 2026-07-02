import { promises } from "../data/beauty";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function WhyChooseUs() {
  return (
    <section id="درباره ما" className="section bg-white">
      <SectionHeading
        eyebrow="اعتماد در هر جزئیات"
        title="چرا لونرا برای پوست شما انتخاب امنی است؟"
      />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {promises.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 0.05}>
              <div className="h-full rounded-[1.7rem] border border-beige/60 bg-porcelain/75 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-gold shadow-sm">
                  <Icon size={24} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/62">{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
