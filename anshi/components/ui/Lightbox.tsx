"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import Photo from "./Photo";

export type LightboxImage = { src: string; alt: string };
export default function Lightbox({ images, index, onClose, onChange }: { images: LightboxImage[]; index: number | null; onClose: () => void; onChange: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    box.current?.querySelector<HTMLElement>("button")?.focus();
    document.body.style.overflow = "hidden";
    const n = images.length;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index! + 1) % n);
      else if (e.key === "ArrowLeft") onChange((index! - 1 + n) % n);
      else if (e.key === "Tab" && box.current) { // focus trap
        const f = Array.from(box.current.querySelectorAll<HTMLElement>("button"));
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; prev?.focus(); };
  }, [open, index, images.length, onClose, onChange]);
  const btn = "absolute z-10 grid h-12 w-12 place-items-center rounded-full border border-main/40 bg-ink/60 text-main transition-colors hover:border-accent hover:text-accent";
  const cur = open ? images[index!] : null;
  return (
    <AnimatePresence>
      {open && cur && (
        <motion.div ref={box} role="dialog" aria-modal="true" aria-label={`Portfolio image ${index! + 1} of ${images.length}`} className="fixed inset-0 z-[100] grid place-items-center bg-ink/95 p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} onClick={onClose}>
          <button aria-label="Close" onClick={onClose} className={`${btn} right-4 top-4`}><X size={20} /></button>
          <button aria-label="Previous image" onClick={(e) => { e.stopPropagation(); onChange((index! - 1 + images.length) % images.length); }} className={`${btn} left-3 top-1/2 -translate-y-1/2 md:left-6`}><ChevronLeft size={20} /></button>
          <button aria-label="Next image" onClick={(e) => { e.stopPropagation(); onChange((index! + 1) % images.length); }} className={`${btn} right-3 top-1/2 -translate-y-1/2 md:right-6`}><ChevronRight size={20} /></button>
          <motion.div key={index} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }} onClick={(e) => e.stopPropagation()} className="relative h-[82svh] w-[88vw] max-w-5xl">
            <Photo src={cur.src} alt={cur.alt} fill sizes="90vw" className="object-contain" priority />
          </motion.div>
          <p className="absolute bottom-5 text-[11px] uppercase tracking-[0.3em] text-main/80" aria-hidden>{index! + 1} / {images.length}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
