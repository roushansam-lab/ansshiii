"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/config/site";

export default function BridalEditorial() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative flex min-h-[80svh] items-center overflow-hidden bg-sub text-ink">
      <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={{ y }} aria-hidden>
        <Photo src={img("bridal-wide")} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-main/95 via-main/75 to-main/10" aria-hidden />
      <div className="wrap relative py-24">
        <Reveal><p className="eyebrow">Bridal Editorial</p>
          <h2 className="h-section mt-5 max-w-3xl">Every bride has a story. <em className="text-gold">Make yours unforgettable.</em></h2>
          <p className="lead mt-6 max-w-lg text-ink/85">Begin with a conversation about your day, your outfit and the way you want to feel.</p>
          <div className="mt-10"><Button href="/contact?service=bridal">Book a bridal consultation</Button></div></Reveal>
      </div>
    </section>
  );
}
