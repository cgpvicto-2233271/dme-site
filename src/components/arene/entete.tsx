"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp, stagger, transition, viewport } from "@/lib/motion";

/* Titre de section, a la maniere d'EWC : un titre gras, une ligne dessous,
   une action a droite. */
export function Titre({
  titre,
  texte,
  action,
  ligne,
}: {
  titre: ReactNode;
  texte?: ReactNode;
  action?: ReactNode;
  ligne?: string;
}) {
  return (
    <motion.div
      variants={fadeUp(0, 16)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport.once}
      className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10"
    >
      <div className="max-w-[52rem]">
        {ligne ? <p className="ligne ligne-red mb-2">{ligne}</p> : null}
        <h2 className="h-section">{titre}</h2>
        {texte ? <div className="mt-2 text-[16px] text-[color:var(--t-2)]">{texte}</div> : null}
      </div>
      {action}
    </motion.div>
  );
}

export type ImageEntete = { src: string; alt: string; position?: string };

/* L'entree d'une page interieure : titre, texte, actions, et une grande
   image arrondie quand la page en a une (photo reelle, jamais un decor). */
export function EntetePage({
  ligne,
  titre,
  texte,
  actions,
  image,
  bas,
}: {
  ligne?: string;
  titre: ReactNode;
  texte?: ReactNode;
  actions?: ReactNode;
  image?: ImageEntete;
  bas?: ReactNode;
}) {
  return (
    <section className="shell pb-[clamp(2.5rem,5vw,4rem)] pt-[clamp(6rem,10vw,7rem)] lg:pt-12">
      <div className={`grid items-center gap-10 ${image ? "lg:grid-cols-[1fr_1.05fr] lg:gap-14" : ""}`}>
        <motion.div variants={stagger(0.07, 0.05)} initial="hidden" animate="visible" className="max-w-[46rem]">
          {ligne ? (
            <motion.p variants={fadeUp(0, 12)}>
              <span className="badge">{ligne}</span>
            </motion.p>
          ) : null}
          <motion.h1 variants={fadeUp(0, 18)} className="h-display mt-5">
            {titre}
          </motion.h1>
          {texte ? (
            <motion.div variants={fadeUp(0, 16)} className="lede mt-5">
              {texte}
            </motion.div>
          ) : null}
          {actions ? (
            <motion.div variants={fadeUp(0, 16)} className="mt-8 flex flex-wrap gap-3">
              {actions}
            </motion.div>
          ) : null}
        </motion.div>
        {image ? (
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition.cinematic, delay: 0.15 }}
            className="relative aspect-[16/10] overflow-hidden rounded-[var(--r-lg)] bg-[color:var(--surface)]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position }}
            />
          </motion.figure>
        ) : null}
      </div>
      {bas ? <div className="mt-10">{bas}</div> : null}
    </section>
  );
}
