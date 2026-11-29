"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/Reveal";
import { testimonials } from "@/config/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  if (n === 0) return null;
  const t = testimonials[i];
  const btn = "grid h-12 w-12 place-items-center rounded-full border border-ink/30 text-ink transition-colors duration-300 hover:border-accent hover:text-gold";
  return (
    <section className="section bg-sub text-ink">
      <div className="wrap text-center">
        <SectionHeading dark center eyebrow="Kind Words" title="What clients say." />
        <div className="mx-auto mt-14 min-h-[220px] max-w-3xl" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }}>
              <blockquote className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light italic leading-snug">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-8 text-[11px] uppercase tracking-[0.3em] text-gold">{t.name} · {t.event}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        {n > 1 && <div className="mt-10 flex justify-center gap-4">
          <button className={btn} aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft size={20} /></button>
          <button className={btn} aria-label="Next testimonial" onClick={() => setI((i + 1) % n)}><ChevronRight size={20} /></button>
        </div>}
      </div>
    </section>
  );
}
