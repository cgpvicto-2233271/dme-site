"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageContext";
import { SIGLE } from "@/lib/marque";
import { fadeUp, stagger } from "@/lib/motion";

/* Le seul moment cinema du site, comme le hero d'EWC : le blason DME rendu
   dans Blender (docs/design/blender/hero.py), en boucle. Les lettres D·M·E
   ouvrent le parcours. Sans mouvement : l'image fixe du meme rendu. */
export function HeroAccueil({ badge }: { badge: { fr: string; en: string } }) {
  const { lang } = useLang();

  return (
    <section className="relative isolate flex min-h-[min(100svh,1000px)] items-end overflow-hidden bg-black">
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
        src="/medias/hero/blason.mp4"
        poster="/medias/hero/blason.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />
      {/* Mouvement reduit : l'image fixe du rendu. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- repli statique de la video */}
      <img src="/medias/hero/blason.webp" alt="" className="absolute inset-0 -z-10 hidden h-full w-full object-cover motion-reduce:block" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0a0b] via-black/10 to-black/30" aria-hidden />

      <motion.div
        variants={stagger(0.08, 0.3)}
        initial="hidden"
        animate="visible"
        className="shell relative pb-[clamp(2rem,5vh,3.5rem)] pt-40 text-center"
      >
        <motion.p variants={fadeUp(0, 12)}>
          <span className="badge">{lang === "en" ? badge.en : badge.fr}</span>
        </motion.p>
        <motion.h1 variants={fadeUp(0, 18)} className="cri mt-5 text-[clamp(2.4rem,6.2vw,5.6rem)]">
          DeathMark Esport
        </motion.h1>
        <motion.p
          variants={fadeUp(0, 14)}
          className="mt-4 text-[clamp(1rem,1.8vw,1.5rem)] font-extrabold uppercase tracking-[0.02em] [font-variation-settings:'wdth'_112]"
          aria-label={SIGLE.map((s) => s.mot).join(", ")}
        >
          {SIGLE.map((s, i) => (
            <span key={s.lettre} aria-hidden>
              <span className="text-[color:var(--red-lift)]">{s.lettre}</span>
              {s.mot.slice(1)}
              {i < SIGLE.length - 1 ? <> <span className="mx-1 text-[color:var(--t-4)] sm:mx-2">·</span> </> : null}
            </span>
          ))}
        </motion.p>
        <motion.div variants={fadeUp(0, 14)} className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/equipes" className="pill">
            {lang === "en" ? "Our rosters" : "Nos rosters"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/hall-of-fame" className="pill-blanc pill">
            {lang === "en" ? "The record" : "Le palmarès"}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
