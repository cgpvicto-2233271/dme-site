"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ReactNode } from "react";
import { useLang, type Lang } from "@/components/LanguageContext";
import { fadeUp, transition, viewport } from "@/lib/motion";
import { EntetePage, type ImageEntete } from "@/components/arene/entete";

type Copy = { fr: string; en: string };

export type ProgramStat   = { value: string; label: Copy };
export type ProgramPlayer = {
  id: string;
  name: string;
  role?: string;
  image?: string | null;
  /** « entier » : personnage montre en pied (rendus d'agents), sinon cadre serre. */
  cadrage?: "serre" | "entier";
  sub?: string;
  x?: string;
  profile?: string;
  bio?: { fr: string; en: string };
  // Dossier complet : ouvre une fiche quand il est present
  fullName?: string;
  nationality?: string;
  story?: { fr: string; en: string };
  timeline?: { year: string; text: string }[];
  achievements?: { fr: string; en: string }[];
};
export type ProgramRoster = {
  id: string;
  name: string;
  competition: string;
  season?: string;
  manager?: string;
  managerUrl?: string;
  players: ProgramPlayer[];
};

type Cta = { href: string; label: Copy };

type Props = {
  jeu: string;
  /** Photo reelle du roster ou de l'equipe pour l'en-tete. */
  image?: ImageEntete;
  title: Copy;
  lead: Copy;
  stats: ProgramStat[];
  rosters: ProgramRoster[];
  primaryCta: Cta;
  secondaryCta?: Cta;
  rosterNote?: Copy;
  rosterNoteHref?: string;
  backHref?: string;
};
const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);
const estExterne = (href: string) => href.startsWith("http");

function profileLabel(url: string) {
  if (url.includes("faceit.com")) return "FACEIT";
  if (url.includes("fandom.com")) return "Leaguepedia";
  if (url.includes("liquipedia")) return "Liquipedia";
  return "Profil";
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div variants={fadeUp(delay, 20)} initial="hidden" whileInView="visible" viewport={viewport.once} className={className}>
      {children}
    </motion.div>
  );
}

function Bouton({ cta, ton, lang }: { cta: Cta; ton: "pill" | "pill-ghost"; lang: Lang }) {
  const contenu = (
    <>
      {pick(cta.label, lang)}
      {estExterne(cta.href) ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
    </>
  );
  return estExterne(cta.href) ? (
    <a href={cta.href} target="_blank" rel="noopener noreferrer" className={ton}>
      {contenu}
    </a>
  ) : (
    <Link href={cta.href} className={ton}>
      {contenu}
    </Link>
  );
}


/* ── Carte joueur : une plinthe ─────────────────────────────────────────────
   Le haut est la niche : portrait detoure s'il existe, sinon le monogramme
   du joueur en chrome extrude. Le bas est la plaque gravee du nom. */
function CarteJoueur({ player, lang, onSelect }: { player: ProgramPlayer; lang: Lang; onSelect: (p: ProgramPlayer) => void }) {
  const dossier = Boolean(player.story);

  const corps = (
    <>
      <div
        className="relative aspect-[3/4] overflow-hidden"
        style={{ background: "radial-gradient(70% 45% at 50% 0%, rgba(236,231,224,0.12), transparent 70%), radial-gradient(70% 45% at 50% 100%, rgba(225,25,45,0.24), transparent 72%), #0a0909" }}
      >
        {player.image ? (
          <Image
            src={player.image}
            alt={player.name}
            fill
            /* WebP deja compresse : servi tel quel (l'AVIF bloque au-dela de
               la taille d'origine des petits rendus). */
            unoptimized={player.image.endsWith(".webp")}
            sizes="(min-width: 1280px) 280px, (min-width: 768px) 30vw, 50vw"
            className={`transition-transform duration-500 group-hover:scale-[1.03] ${
              player.cadrage === "entier" ? "object-contain object-bottom px-2 pt-5" : "object-cover object-top"
            }`}
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-[clamp(4.5rem,8vw,6.5rem)] font-black italic tracking-[-0.05em] text-white/15 [font-variation-settings:'wdth'_120]" aria-hidden>
            {player.name[0].toUpperCase()}
          </span>
        )}
        {player.role ? (
          <span className="ligne ligne-red absolute left-3 top-3 bg-[color:var(--ink)]/80 px-2.5 py-1 !text-[9px]">{player.role}</span>
        ) : null}
      </div>
      <div className="flex min-h-[78px] items-center justify-between gap-3 border-t border-[color:var(--line)] px-4 py-4">
        <span className="min-w-0">
          <span className="h-card block truncate !text-[1.15rem]">{player.name}</span>
          {player.fullName ? <span className="mt-1 block truncate text-[13px] text-[color:var(--t-3)]">{player.fullName}</span> : null}
        </span>
        {dossier ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[color:var(--t-3)] transition-colors group-hover:text-[color:var(--red)]" aria-hidden />
        ) : player.profile ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[color:var(--t-3)] transition-colors group-hover:text-[color:var(--red)]" aria-hidden />
        ) : null}
      </div>
    </>
  );

  return dossier ? (
    <button
      type="button"
      onClick={() => onSelect(player)}
      aria-label={lang === "en" ? `Open ${player.name}'s profile` : `Ouvrir la fiche de ${player.name}`}
      className="surface lift group block w-full overflow-hidden text-left"
    >
      {corps}
    </button>
  ) : player.profile ? (
    /* Sans dossier redige, la carte mene directement au profil public. */
    <a
      href={player.profile}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${player.name}, ${profileLabel(player.profile)}`}
      className="surface lift group block overflow-hidden"
    >
      {corps}
    </a>
  ) : (
    <div className="surface group overflow-hidden">{corps}</div>
  );
}

/* ── Fiche joueur ───────────────────────────────────────────────────────── */
function FicheJoueur({ player, lang, onClose }: { player: ProgramPlayer; lang: Lang; onClose: () => void }) {
  const fr = lang === "fr";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition.quick}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={player.name}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        className="surface relative z-10 grid max-h-[88vh] w-full max-w-[920px] overflow-hidden md:grid-cols-[300px_1fr]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={transition.reveal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative hidden bg-[color:var(--surface-2)] md:block">
          {player.image ? <Image src={player.image} alt="" fill sizes="300px" className="object-cover object-top" /> : null}
        </div>

        <div className="relative flex flex-col overflow-y-auto p-6 sm:p-8" data-lenis-prevent>
          <button
            type="button"
            onClick={onClose}
            aria-label={fr ? "Fermer" : "Close"}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center border border-[color:var(--line-2)] text-[color:var(--t-2)] transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <p className="ligne ligne-red pr-12">
            {player.role}
            {player.nationality ? ` · ${player.nationality}` : ""}
          </p>
          <h3 className="monument monument-lg mt-4">{player.name}</h3>
          {player.fullName ? <p className="mt-2 text-[14px] text-[color:var(--t-3)]">{player.fullName}</p> : null}

          {player.story ? <p className="mt-6 text-[15px] leading-relaxed text-[color:var(--t-2)]">{fr ? player.story.fr : player.story.en}</p> : null}

          {player.timeline && player.timeline.length > 0 ? (
            <div className="mt-8">
              <p className="ligne !text-[10px] !text-[color:var(--t-1)]">{fr ? "Parcours" : "Career"}</p>
              <ul className="mt-3 space-y-2">
                {player.timeline.map((t, i) => (
                  <li key={i} className="flex gap-4 text-[14px]">
                    <span className="w-12 shrink-0 font-semibold tabular-nums text-[color:var(--red-lift)]">{t.year}</span>
                    <span className="text-[color:var(--t-2)]">{t.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {player.achievements && player.achievements.length > 0 ? (
            <div className="mt-8">
              <p className="ligne !text-[10px] !text-[color:var(--t-1)]">{fr ? "Faits d'armes" : "Achievements"}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {player.achievements.map((a, i) => (
                  <li key={i} className="border border-[color:var(--line-2)] px-3 py-1.5 text-[13px] text-[color:var(--t-2)]">
                    {fr ? a.fr : a.en}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {player.x || player.profile ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {player.x ? (
                <a href={player.x} target="_blank" rel="noopener noreferrer" className="pill-ghost min-h-10 text-[14px]">
                  X <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
              {player.profile ? (
                <a href={player.profile} target="_blank" rel="noopener noreferrer" className="pill-ghost min-h-10 text-[14px]">
                  {profileLabel(player.profile)} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────────
   L'en-tete commun (titre, photo, chiffres), puis le roster en cartes. */
export function TeamProgramPage({
  jeu,
  image,
  title,
  lead,
  stats,
  rosters,
  primaryCta,
  secondaryCta,
  rosterNote,
  rosterNoteHref,
  backHref,
}: Props) {
  const { lang } = useLang();
  const [fiche, setFiche] = useState<ProgramPlayer | null>(null);

  return (
    <div className="min-h-screen text-[color:var(--t-1)]">
      {/* ── Hero : l'en-tete commun, avec la photo du roster ──────────── */}
      <EntetePage
        ligne={jeu}
        titre={pick(title, lang)}
        texte={
          <>
            {backHref ? (
              <Link href={backHref} className="mb-4 inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.03em] text-[color:var(--t-3)] transition-colors hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                {lang === "en" ? "All teams" : "Toutes les équipes"}
              </Link>
            ) : null}
            <span className="block">{pick(lead, lang)}</span>
          </>
        }
        actions={
          <>
            <Bouton cta={primaryCta} ton="pill" lang={lang} />
            {secondaryCta ? <Bouton cta={secondaryCta} ton="pill-ghost" lang={lang} /> : null}
          </>
        }
        image={image}
        bas={
          <dl className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label.en} className="surface flex flex-col-reverse p-5 md:p-6">
                <dt className="ligne mt-3">{pick(stat.label, lang)}</dt>
                <dd className="fiche-valeur">{stat.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* ── Roster principal ─────────────────────────────────────────── */}
      <section className="shell band pt-4">
        {rosters.map((roster) => (
          <div key={roster.id}>
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="ligne ligne-red">
                  {roster.competition}
                  {roster.season ? ` · ${roster.season}` : ""}
                </p>
                <h2 className="monument monument-lg mt-4">{roster.name}</h2>
              </div>
              {roster.manager ? (
                roster.managerUrl ? (
                  <a href={roster.managerUrl} target="_blank" rel="noopener noreferrer" className="pill-ghost !min-h-[42px] !text-[11px]">
                    Manager · <span className="text-white">{roster.manager}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : (
                  <span className="pill-ghost !min-h-[42px] !text-[11px]">
                    Manager · <span className="text-white">{roster.manager}</span>
                  </span>
                )
              ) : null}
            </Reveal>

            <div
              className={`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5 ${
                roster.players.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"
              }`}
            >
              {roster.players.map((player, i) => (
                <Reveal key={player.id} delay={i * 0.05}>
                  <CarteJoueur player={player} lang={lang} onSelect={setFiche} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        {rosterNote ? (
          <Reveal className="surface mt-8 p-6 md:p-8">
            <p className="ligne mb-4 !text-[10px]">{lang === "en" ? "The road here" : "Le chemin jusqu'ici"}</p>
            <p className="max-w-[80ch] text-[15px] leading-relaxed text-[color:var(--t-2)]">{pick(rosterNote, lang)}</p>
            {rosterNoteHref ? (
              <a href={rosterNoteHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                {lang === "en" ? "Read more" : "En savoir plus"}
                <ArrowUpRight className="h-4 w-4 text-[color:var(--red)]" aria-hidden />
              </a>
            ) : null}
          </Reveal>
        ) : null}
      </section>

      <AnimatePresence>
        {fiche ? <FicheJoueur player={fiche} lang={lang} onClose={() => setFiche(null)} /> : null}
      </AnimatePresence>
    </div>
  );
}
