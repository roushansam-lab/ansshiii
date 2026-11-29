"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem, SectionHeading } from "@/components/ui/Reveal";
import { services } from "@/config/site";
import { ease } from "@/lib/motion";

const t = { duration: 0.45, ease };
export default function ServicesGrid() {
  return (
    <section className="section bg-sub">
      <div className="wrap">
        <SectionHeading eyebrow="Signature Services" title="Three ways to be beautifully yourself." className="max-w-3xl" />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <motion.div initial="rest" whileHover="hover" whileFocus="hover" animate="rest">
                <Link href={`/services/${s.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-sub" aria-label={`${s.title}: explore service`}>
                  <motion.div className="absolute inset-0" variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }} transition={t}>
                    <Photo src={s.image} alt={`${s.title} by Anshi Makeup Studio`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                  </motion.div>
                  <motion.div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/55 to-transparent" variants={{ rest: { opacity: 0.8 }, hover: { opacity: 1 } }} transition={t} />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-main md:p-8">
                    <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-accent">{s.label}</p>
                    <motion.h3 className="mt-2 font-display text-[28px] font-light md:text-[32px]" variants={{ rest: { y: 0 }, hover: { y: -4 } }} transition={t}>{s.title}</motion.h3>
                    <p className="mt-3 text-sm leading-relaxed text-main/90">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">Explore service
                      <motion.span variants={{ rest: { x: 0 }, hover: { x: 4 } }} transition={t}><ArrowUpRight size={16} aria-hidden /></motion.span></span>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
