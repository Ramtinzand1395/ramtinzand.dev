import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { navItems } from "../constants/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { cn } from "../utils/cn";
import Logo from "../assets/logo.png";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => navItems.map((item) => item.href), []);
  const active = useActiveSection(sectionIds);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-3xl px-4 py-3 shadow-[0_12px_50px_rgba(0,0,0,.25)]">
        <a
          href="#home"
          className="focus-ring flex items-center gap-3 rounded-2xl"
          aria-label="رفتن به خانه"
        >
          <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-secondary font-black text-ink shadow-[0_0_30px_rgba(0,229,255,.28)]">
            <img src={Logo} alt="لوگوی رامتین زند" className="h-full w-full object-cover" loading="eager" />
          </span>
          <span className="hidden text-sm font-bold text-white sm:block">
            رامتین زند
          </span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring rounded-2xl px-4 py-2 text-sm text-white/68 transition-all duration-500 hover:bg-white/7 hover:text-primary",
                active === item.href &&
                  "bg-primary/10 text-primary shadow-[0_0_25px_rgba(0,229,255,.14)]",
              )}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="focus-ring hidden rounded-2xl bg-white/8 px-4 py-2 text-sm font-bold text-white transition-all duration-500 hover:bg-primary/15 hover:text-primary lg:inline-flex"
        >
          شروع همکاری
        </a>
        <button
          type="button"
          aria-label="باز کردن منوی موبایل"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl p-3 lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-2xl px-4 py-3 text-sm text-white/78 transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
};
