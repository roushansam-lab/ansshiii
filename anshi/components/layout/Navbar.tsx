"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import Button from "@/components/ui/Button";

function Logo() {
  return (<span className="flex flex-col leading-none"><span className="font-display text-[28px] font-light tracking-wide text-ink">Anshi</span><span className="mt-1 text-[9px] font-medium uppercase tracking-[0.42em] text-gold">Makeup Studio</span></span>);
}
export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  useEffect(() => { const on = () => setScrolled(window.scrollY > 40); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-500", scrolled ? "bg-main/90 py-3 shadow-[0_1px_0_rgba(197,164,109,.5)] backdrop-blur-md" : "bg-transparent py-5 md:py-6")}>
      <nav className="wrap flex items-center justify-between" aria-label="Primary">
        <Link href="/" aria-label={`${site.name} home`}><Logo /></Link>
        <ul className="hidden items-center gap-10 lg:flex">
          {site.nav.map((n) => (
            <li key={n.href}><Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={cn("relative py-2 text-[12px] uppercase tracking-[0.22em] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-gold hover:after:scale-x-100", isActive(n.href) ? "text-gold after:scale-x-100" : "text-ink")}>{n.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button href="/contact" className="hidden min-h-11 px-6 lg:inline-flex">Book</Button>
          <button className="grid h-12 w-12 place-items-center text-ink lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={26} /></button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-main px-5 py-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} role="dialog" aria-modal="true" aria-label="Menu">
            <div className="flex items-center justify-between"><Logo />
              <button ref={closeRef} className="grid h-12 w-12 place-items-center text-ink" aria-label="Close menu" onClick={() => setOpen(false)}><X size={26} /></button></div>
            <ul className="mt-12 flex flex-1 flex-col gap-4">
              {site.nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.07, duration: 0.55, ease }}>
                  <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("font-display text-5xl font-light transition-colors hover:text-gold", isActive(n.href) ? "text-gold" : "text-ink")}>{n.label}</Link></motion.li>
              ))}
            </ul>
            <Button href="/contact" className="mt-8 w-full">Book your session</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
