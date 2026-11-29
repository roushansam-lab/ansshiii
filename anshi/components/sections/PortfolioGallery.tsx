"use client";
import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import Photo from "@/components/ui/Photo";
import { categoryName, portfolio, type Category, type PortfolioItem } from "@/config/site";
import { cn } from "@/lib/utils";
import { ease, fadeUp, stagger } from "@/lib/motion";

const filters: { label: string; value: "all" | Category }[] = [{ label: "All", value: "all" }, { label: "Bridal", value: "bridal" }, { label: "Celebrity", value: "celebrity" }, { label: "Party & Occasion", value: "party" }];

export default function PortfolioGallery({ items = portfolio, showFilters = true, limit }: { items?: PortfolioItem[]; showFilters?: boolean; limit?: number }) {
  const [f, setF] = useState<"all" | Category>("all");
  const [idx, setIdx] = useState<number | null>(null);
  const shown = useMemo(() => items.filter((p) => f === "all" || p.category === f).slice(0, limit), [items, f, limit]);
  const close = useCallback(() => setIdx(null), []);
  return (
    <div>
      {showFilters && (
        <div role="group" aria-label="Filter portfolio by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          {filters.map((x) => (
            <button key={x.value} aria-pressed={f === x.value} onClick={() => setF(x.value)}
              className={cn("min-h-11 shrink-0 whitespace-nowrap border px-5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300", f === x.value ? "border-ink bg-ink text-main" : "border-ink/30 text-ink hover:border-ink")}>{x.label}</button>
          ))}
        </div>
      )}
      <motion.ul key={f} variants={stagger(0.07)} initial="hidden" animate="show" className={cn("columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6", showFilters && "mt-10")}>
        {shown.map((p, i) => (
          <motion.li key={p.src} variants={fadeUp} className="break-inside-avoid">
            <motion.button type="button" initial="rest" whileHover="hover" whileFocus="hover" animate="rest" onClick={() => setIdx(i)} aria-label={`Open image: ${categoryName[p.category]}, ${p.alt}`} className="relative block w-full overflow-hidden rounded-[3px] bg-sub text-left">
              <div className={cn("relative w-full", p.ratio)}>
                <motion.div className="absolute inset-0" variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }} transition={{ duration: 0.45, ease }}>
                  <Photo src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="object-cover" />
                </motion.div>
              </div>
              <motion.div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-accent/10 to-transparent" variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }} transition={{ duration: 0.4 }} />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-main md:p-5">
                <motion.span className="text-[10px] uppercase tracking-[0.25em]" variants={{ rest: { opacity: 0, y: 8 }, hover: { opacity: 1, y: 0 } }} transition={{ duration: 0.4, ease }}>{categoryName[p.category]}</motion.span>
                <motion.span variants={{ rest: { opacity: 0, x: -6 }, hover: { opacity: 1, x: 0 } }} transition={{ duration: 0.4, ease }} className="text-accent"><ArrowUpRight size={20} aria-hidden /></motion.span>
              </div>
            </motion.button>
          </motion.li>
        ))}
      </motion.ul>
      <Lightbox images={shown} index={idx} onClose={close} onChange={setIdx} />
    </div>
  );
}
