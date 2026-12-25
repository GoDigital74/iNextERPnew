"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";

import { openCalendlyPopup } from "@/components/sections/CalendlyPopup";
import { Button } from "@/components/ui/button";

/* ---------- Animation variants ---------- */

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);



  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.classList.toggle("hero-paused", !entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden sm:overflow-visible bg-[#031824]">
      {/* ========================================================= */}
      {/* BACKGROUND                                                */}
      {/* ========================================================= */}

      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 95% at 50% -12%, #3cb4f2 0%, #1c8fd6 18%, #1370ad 36%, #0d5180 54%, #083a5c 72%, #05263c 88%, #031824 100%)",
        }}
      />

      <div
        className="hero-ambient hero-anim-grid absolute inset-0 overflow-hidden opacity-[0.12]"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 78% at 50% 6%, black 25%, rgba(0,0,0,0.35) 62%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 78% at 50% 6%, black 25%, rgba(0,0,0,0.35) 62%, transparent 100%)",
        }}
      >
        <div
          className="hero-ambient hero-anim-grid-drift absolute -inset-16"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.95) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.95) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Ambient aurora */}
      <div className="hero-ambient hero-anim-aurora absolute -top-[18%] left-1/2 h-[60%] w-[68%] -translate-x-1/2 rounded-full bg-[#7fd7ff]/30 opacity-45 blur-[160px]" />

      <div className="hero-ambient hero-anim-drift-left absolute bottom-[8%] left-[10%] h-[46%] w-[42%] rounded-full bg-[#1881c4]/45 blur-[150px]" />

      <div className="hero-ambient hero-anim-drift-right absolute bottom-[12%] right-[8%] h-[42%] w-[38%] rounded-full bg-[#38e0d0]/22 blur-[150px]" />

      {/* Light sweep */}
      <div className="hero-ambient hero-anim-sweep absolute inset-y-0 w-[32%] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)]" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 88% 72% at 50% 34%, transparent 42%, rgba(2,14,24,0.58) 100%)",
        }}
      />

      {/* ========================================================= */}
      {/* HERO CONTENT                                              */}
      {/* ========================================================= */}

      <motion.div
        variants={container}
        initial={false}
        animate="show"
        className="section-container relative z-10 flex flex-col items-center gap-7 pt-22 text-center sm:pt-24 lg:pt-24"
      >
        {/* Badge */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.12] px-3 py-2 text-[11px] sm:text-[17px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-1.5">
            <span className="hero-ambient hero-anim-ping absolute inline-flex h-full w-full rounded-full bg-accent-300" />

            <span className="relative inline-flex h-2.5 w-2 rounded-full bg-accent-300" />
          </span>
          POS · Inventory · Billing · Accounting · CRM
        </motion.div>

        {/* Heading */}
        <div className="hero-copy w-full max-w-3xl text-[clamp(1.65rem,7.5vw,2.25rem)] font-bold leading-[1.12] tracking-tight text-white [text-shadow:0_2px_28px_rgba(3,24,36,0.55)] sm:text-5xl xl:text-6xl">
          <motion.span variants={item} className="block">Run Your Business.</motion.span>
          <motion.span variants={item} className="block text-brand-50">Smarter. Faster. Better.</motion.span>
        </div>

        <h1 className="mx-auto max-w-2xl px-2 text-center text-xl font-semibold leading-snug text-balance text-white sm:text-2xl">
          Complete ERP, POS &amp; Inventory Software for Retail &amp; Wholesale
        </h1>

        {/* CTA */}
        <motion.div variants={item} className="relative mt-0">
          <span
            aria-hidden
            className="hero-ambient hero-anim-glow absolute inset-0 -z-10 rounded-xl bg-white/50 blur-2xl"
          />

          <Button
            onClick={openCalendlyPopup}
            variant="outline"
            size="lg"
            magnetic
            showArrow
            className="rounded-xl border-transparent text-brand-700 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.55)] hover:bg-brand-50"
          >
            Book Free Demo
          </Button>
        </motion.div>
      </motion.div>

      {/* ========================================================= */}
      {/* PRODUCT IMAGE + CURVE                                      */}
      {/* ========================================================= */}

      <div className="relative z-10 mt-10 pb-0 sm:mt-12 lg:mt-14">
        {/* ------------------------------------------------------- */}
        {/* WHITE CURVE & SOLID BOTTOM FILL                          */}
        {/* ------------------------------------------------------- */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 top-[43%] z-10 hidden flex-col sm:flex">
          <svg
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="block h-56 w-full shrink-0 sm:h-64 lg:h-72"
          >
            <path
              d="
                M0,30
                C180,95 360,135 540,155
                C610,163 670,168 720,168
                C770,168 830,163 900,155
                C1080,135 1260,95 1440,30
                L1440,220
                L0,220
                Z
              "
              fill="white"
            />
          </svg>
          {/* Fills the rest of the space behind the image, preventing the gap */}
          <div className="flex-1 bg-white -mt-[1px]" />
        </div>

        {/* ------------------------------------------------------- */}
        {/* PRODUCT SCREENSHOT                                       */}
        {/* ------------------------------------------------------- */}
        <div
          className="section-container relative z-30"
          style={{ perspective: 1400 }}
        >
          <motion.div
            initial={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
            }}
            transition={{
              duration: 1.3,
              delay: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="hero-ambient hero-anim-float relative mx-auto aspect-[3/2] w-full max-w-5xl">
              <Image
                src="/dashboard/erp-dashboard.webp"
                alt="iNextERP Dashboard and Mobile View"
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* ------------------------------------------------------- */}
        {/* BOTTOM SPACING BLOCK                                     */}
        {/* ------------------------------------------------------- */}
        <div className="relative z-10 h-12 sm:h-16 lg:h-18" />
      </div>
    </section>
  );
}

