import { products } from "../data/beauty";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function BestSellers() {
  return (
    <section id="فروشگاه" className="section bg-porcelain">
      <SectionHeading
        eyebrow="پرفروش‌های لونرا"
        title="محصولاتی که دوباره سفارش داده می‌شوند"
        text="کارت‌های محصول برای تصمیم سریع ساخته شده‌اند: تصویر واضح، امتیاز، قیمت و اقدام خرید بدون اصطکاک."
      />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {products.map((product, index) => (
          <Reveal key={product.name} delay={index * 0.05}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
