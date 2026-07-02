import { brand } from "../data/beauty";

export function BrandMark() {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="خانه لونرا">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/70 shadow-glow backdrop-blur-xl transition duration-300 group-hover:scale-105">
        <span className="relative h-5 w-5 rounded-full border border-gold">
          <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
        </span>
      </span>
      <span className="leading-none">
        <span className="block text-xl font-semibold tracking-normal text-ink">{brand.name}</span>
        <span className="mt-1 block text-[10px] font-medium text-ink/50">{brand.tagline}</span>
      </span>
    </a>
  );
}
