import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "../data/beauty";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/60 bg-white/55 px-4 py-3 shadow-[0_10px_45px_rgba(31,41,55,0.08)] backdrop-blur-2xl"
        aria-label="ناوبری اصلی"
      >
        <BrandMark />
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-ink/70 transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="icon-button" aria-label="جستجو">
            <Search size={19} />
          </button>
          <button className="icon-button relative" aria-label="سبد خرید">
            <ShoppingBag size={19} />
            <span className="absolute -left-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-white">
              ۲
            </span>
          </button>
          <button className="icon-button lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="منو">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl border border-white/70 bg-white/85 p-4 shadow-luxury backdrop-blur-2xl lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink/75 transition hover:bg-porcelain"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
