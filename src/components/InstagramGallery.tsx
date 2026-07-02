// import { Instagram } from "lucide-react";
import { gallery } from "../data/beauty";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function InstagramGallery() {
  return (
    <section className="section bg-porcelain">
      <SectionHeading eyebrow="@Lunéra Cosmetics" title="زیبایی لونرا در قاب روزمره" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-6">
        {gallery.map((image, index) => (
          <Reveal key={image} delay={index * 0.035}>
            <a href="#خبرنامه" className="group relative block aspect-square overflow-hidden rounded-[1.35rem] shadow-sm">
              <img src={image} alt={`تصویر اینستاگرام لونرا ${index + 1}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition duration-300 group-hover:bg-ink/28 group-hover:opacity-100">
                {/* <Instagram size={24} /> */}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
