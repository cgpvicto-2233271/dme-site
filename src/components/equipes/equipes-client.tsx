"use client";

import { EntetePage, Titre } from "@/components/arene/entete";
import { CarteProgramme } from "@/components/arene/carte-programme";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useLang, type Lang } from "@/components/LanguageContext";
import { PROGRAMMES } from "@/lib/programmes";
import { fadeUp, viewport } from "@/lib/motion";

type Copy = { fr: string; en: string };

export type TeamPillar = { title: Copy; text: Copy };

type Props = { pillars: TeamPillar[] };

const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div variants={fadeUp(delay, 20)} initial="hidden" whileInView="visible" viewport={viewport.once} className={className}>
      {children}
    </motion.div>
  );
}

export function EquipesClient({ pillars }: Props) {
  const { lang } = useLang();

  return (
    <div className="min-h-screen text-[color:var(--t-1)]">
      <EntetePage
        ligne={lang === "en" ? "Teams · Season 2026" : "Équipes · Saison 2026"}
        image={{ src: "/medias/lan/ets-2026-equipe.webp", alt: lang === "en" ? "The DME roster in jersey at LAN ÉTS 2026" : "Le roster DME en maillot à la LAN ÉTS 2026" }}
        titre={lang === "en" ? "Three games. Three rosters." : "Trois jeux. Trois rosters."}
        texte={
          lang === "en"
            ? "One main roster per title, from the MOBA to the FPS: League of Legends, Valorant and, since September 2026, Counter-Strike 2."
            : "Un roster principal par titre, du MOBA au FPS : League of Legends, Valorant et, depuis septembre 2026, Counter-Strike 2."
        }
      />

      {/* ── Les rosters ──────────────────────────────────────────────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {PROGRAMMES.map((prog, i) => (
            <Reveal key={prog.href} delay={i * 0.06}>
              <CarteProgramme prog={prog} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Ce qui tient la structure : trois piliers numerotes ──────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <Titre ligne={lang === "en" ? "The structure" : "La structure"} titre={lang === "en" ? "What holds it together." : "Ce qui tient la structure."} />
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title.fr} delay={i * 0.06} className="surface p-6 md:p-8">
              <p className="monument text-[clamp(3rem,5vw,4.2rem)] !leading-none !text-[color:var(--red)]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="h-card mt-6">{pick(p.title, lang)}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--t-2)]">{pick(p.text, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Rejoindre ────────────────────────────────────────────────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <Reveal className="surface grid items-center gap-8 overflow-hidden p-6 md:grid-cols-[auto_1fr_auto] md:p-10">
          <Image src="/logo/logo-dme.png" alt="" width={160} height={160} className="hidden w-[120px] md:block h-auto" />
          <div>
            <p className="ligne ligne-red">{lang === "en" ? "Tryouts" : "Recrutement"}</p>
            <h2 className="h-section mt-4 max-w-[18ch]">{lang === "en" ? "A roster is looking for you." : "Un roster cherche ton profil."}</h2>
            <p className="lede mt-4">
              {lang === "en" ? "Tryouts are open across all our programs." : "Les tests sont ouverts sur tous nos programmes."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/recrutement" className="pill">
              {lang === "en" ? "Try out" : "Passer un test"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/hall-of-fame" className="pill-ghost">
              {lang === "en" ? "The record" : "Le palmarès"}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
