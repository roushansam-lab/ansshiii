"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease, fadeUp, stagger } from "@/lib/motion";

const vp = { once: true, margin: "-80px" } as const;

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (<motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, delay, ease }}>{children}</motion.div>);
}
/** Parent that staggers its <StaggerItem> children on scroll. */
export function Stagger({ children, className, each = 0.12 }: { children: React.ReactNode; className?: string; each?: number }) {
  return (<motion.div className={className} variants={stagger(each)} initial="hidden" whileInView="show" viewport={vp}>{children}</motion.div>);
}
export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={fadeUp}>{children}</motion.div>;
}
/** Clip-path image reveal (~900ms). */
export function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (<motion.div className={cn("overflow-hidden", className)} initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, ease }}>{children}</motion.div>);
}
/** Word-by-word masked headline. Plain-text title; accessible via aria-label. */
export function WordReveal({ text, as = "h1", className, delay = 0, italic = [], onView = false }: { text: string; as?: "h1" | "h2" | "p"; className?: string; delay?: number; italic?: number[]; onView?: boolean }) {
  const Tag = as as React.ElementType;
  const trigger = onView ? { whileInView: "show", viewport: vp } : { animate: "show" };
  return (
    <Tag className={className} aria-label={text}>
      <motion.span aria-hidden className="inline" variants={stagger(0.09, delay)} initial="hidden" {...trigger}>
        {text.split(" ").map((w, i) => (
          <span key={i} className="mr-[0.24em] inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span className={cn("inline-block", italic.includes(i) && "italic text-gold")} variants={{ hidden: { y: "115%" }, show: { y: "0%", transition: { duration: 0.95, ease } } }}>{w}</motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
export function SectionHeading({ eyebrow, title, dark, className, center }: { eyebrow: string; title: React.ReactNode; dark?: boolean; className?: string; center?: boolean }) {
  return (<Reveal className={cn(center && "text-center", className)}><p className={dark ? "eyebrow" : "eyebrow"}>{eyebrow}</p><h2 className={cn("h-section mt-5", dark ? "text-ink" : "text-ink")}>{title}</h2></Reveal>);
}
