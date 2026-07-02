import { Heart, ShoppingBag, Star } from "lucide-react";
import type { products } from "../data/beauty";

type Product = (typeof products)[number];

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group rounded-[1.75rem] border border-beige/60 bg-white p-3 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-luxury">
      <div className="relative aspect-[1.02] overflow-hidden rounded-[1.35rem] bg-porcelain">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
        <span className="absolute right-4 top-4 rounded-full bg-white/78 px-3 py-1 text-xs font-bold text-ink/70 backdrop-blur-xl">
          {product.badge}
        </span>
        <button className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/78 text-ink/70 backdrop-blur-xl transition hover:bg-petal hover:text-ink" aria-label={`افزودن ${product.name} به علاقه‌مندی`}>
          <Heart size={18} />
        </button>
      </div>
      <div className="p-3 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold leading-7 text-ink">{product.name}</h3>
          <span className="flex items-center gap-1 text-sm font-bold text-gold">
            <Star size={15} fill="currentColor" />
            {product.rating}
          </span>
        </div>
        <p className="mt-3 text-sm font-semibold text-ink/62">{product.price}</p>
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
          <ShoppingBag size={18} />
          افزودن به سبد
        </button>
      </div>
    </article>
  );
}
