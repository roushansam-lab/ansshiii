"use client";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { WordReveal } from "@/components/ui/Reveal";
import { heroImages } from "@/config/site";
import { ease, fadeUp, stagger } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-main text-ink">
      <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_40%,rgba(197,164,109,0.38)_0%,#E8DCCB_36%,#F8F4ED_78%)]" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: "easeOut" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-main/60 via-transparent to-main/30" aria-hidden />
      <div className="wrap relative grid items-center gap-8 pb-28 pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        <motion.div className="lg:col-span-7" variants={stagger(0.15, 0.2)} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="eyebrow">Anshi Makeup Studio</motion.p>
          <WordReveal text="The Art of Timeless Beauty." className="h-hero mt-6" italic={[3]} delay={0.45} />
          <motion.p variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.9 } } }} className="lead mt-8 max-w-lg text-ink/80">
            Where artistry meets elegance. Discover a beauty experience designed around your individuality and your most unforgettable occasions.
          </motion.p>
          <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 1.15 } } }} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <motion.div variants={fadeUp}><Button href="/contact" className="w-full sm:w-auto">Book your session</Button></motion.div>
            <motion.div variants={fadeUp}><Button href="/portfolio" variant="secondary" className="w-full sm:w-auto">Explore portfolio</Button></motion.div>
          </motion.div>
        </motion.div>
        <div className="lg:col-span-5"><CardCarousel images={heroImages} /></div>
      </div>
      <motion.div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink/70 md:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.8 }}>
        Scroll<motion.span className="block h-10 w-px origin-top bg-accent" animate={{ scaleY: [0.2, 1, 0.2] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
    </section>
  );
}
