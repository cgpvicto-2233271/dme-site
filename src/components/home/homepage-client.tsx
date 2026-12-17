"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { ReactNode } from "react";
import { useLang, type Lang } from "@/components/LanguageContext";
import { NumberTicker } from "@/components/ui/number-ticker";
import { DISTINCTION, PARTENAIRES_OFFICIELS } from "@/lib/marque";
import { PROGRAMMES } from "@/lib/programmes";
import { fadeUp, viewport } from "@/lib/motion";
import { HeroAccueil } from "@/components/arene/hero-accueil";
import { CarteProgramme } from "@/components/arene/carte-programme";
import { LogoJeu } from "@/components/arene/logo-jeu";
import { Titre } from "@/components/arene/entete";

type Copy = { fr: string; en: string };

export type HomeVod = { id: string; ligue: string; matchup: string; youtubeId: string };

export type Palmares = {
  cashprize: number;
  premieres: number;
  titres: number;
  lans: number;
  titresLan: number;
  etsCashprize: string | null;
};

/** Un resultat affiche en carte « position », comme les cartes de points d'EWC. */
export type Resultat = {
  id: string;
  court: string;
  quand: string;
  rang: number;
  champion: boolean;
  cashprize: string | null;
  detail: string;
};

export type DernierMatch = {
  ligue: string;
  date: string;
  adversaire: string;
  score: string;
  issue: Copy;
};

type Props = {
  palmares: Palmares;
  vods: HomeVod[];
  resultats: Resultat[];
  match: DernierMatch;
};

const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);

function rangTexte(r: Pick<Resultat, "rang" | "champion">, lang: Lang) {
  if (r.champion) return "Champions";
  if (lang === "en") return `Position #${r.rang}`;
  return r.rang === 1 ? "1re place" : `${r.rang}e place`;
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div variants={fadeUp(delay, 18)} initial="hidden" whileInView="visible" viewport={viewport.once} className={className}>
      {children}
    </motion.div>
  );
}

function LienSection({ href, children }: { href: "/hall-of-fame" | "/equipes" | "/partenaires"; children: ReactNode }) {
  return (
    <Link href={href} className="pill-ghost !min-h-11">
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

/* ─── Photos reelles (LAN ETS 2026, Montreal Gaming / Exutoire) ─────────── */
const PHOTOS = {
  equipe: "/medias/lan/ets-2026-equipe.webp",
  victoire: "/medias/lan/ets-2026-victoire.webp",
  poignees: "/medias/lan/ets-2026-poignees.webp",
  concentration: "/medias/lan/ets-2026-concentration.webp",
  maillots: "/medias/lan/ets-2026-maillots.webp",
  celebration: "/medias/lan/ets-2026-celebration.webp",
} as const;

/* ═══ A LA UNE : les deux derniers resultats, en grandes cartes ═══════════ */
function ALaUne({ match }: { match: DernierMatch }) {
  const { lang } = useLang();
  return (
    <section className="shell pb-6 pt-6 md:pt-8">
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Link href="/hall-of-fame" className="surface lift group grid h-full overflow-hidden sm:grid-cols-[0.9fr_1.1fr]">
            <span className="relative block aspect-[16/10] overflow-hidden sm:aspect-auto">
              <Image src={PHOTOS.celebration} alt="" fill unoptimized sizes="(min-width: 1024px) 25vw, 100vw" className="carte-image object-cover" />
            </span>
            <span className="flex flex-col p-6">
              <span className="flex gap-2">
                <span className="badge">Champions</span>
                <span className="badge badge-sombre">10.2026</span>
              </span>
              <span className="h-card mt-4 !text-[1.4rem]">Aegis Challengers League Summer 2026</span>
              <span className="mt-2 text-[15px] text-[color:var(--t-2)]">
                {lang === "en"
                  ? "Final won 3-0 over 9LE. North America's Tier 2 crown comes to Québec."
                  : "Finale gagnée 3-0 contre 9LE. La couronne du Tier 2 nord-américain est québécoise."}
              </span>
              <span className="mt-auto pt-5 text-[13px] font-bold uppercase tracking-[0.04em] text-[color:var(--t-3)]">
                Karsiak · yuu13 · Moss · Melke · Redemption
              </span>
            </span>
          </Link>
        </Reveal>
        <Reveal delay={0.06}>
          <Link href="/hall-of-fame" className="surface lift group flex h-full flex-col p-6">
            <span className="flex gap-2">
              <span className="badge badge-sombre">{lang === "en" ? "Latest match" : "Dernier match"}</span>
              <span className="badge badge-contour">{match.date}</span>
            </span>
            <span className="ligne mt-4">{match.ligue}</span>
            <span className="mt-3 flex items-center gap-5">
              <span className="text-[clamp(2.4rem,4vw,3.4rem)] font-black italic leading-none tracking-[-0.04em] [font-variation-settings:'wdth'_120]">DME</span>
              <span className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold tabular-nums text-[color:var(--t-2)]">{match.score}</span>
              <span className="text-[clamp(2.4rem,4vw,3.4rem)] font-black italic leading-none tracking-[-0.04em] text-[color:var(--t-3)] [font-variation-settings:'wdth'_120]">
                {match.adversaire}
              </span>
            </span>
            <span className="mt-4 text-[15px] text-[color:var(--t-2)]">{pick(match.issue, lang)}</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13px] font-extrabold uppercase tracking-[0.04em]">
              {lang === "en" ? "Full record" : "Tout le palmarès"}
              <ArrowRight className="h-4 w-4 text-[color:var(--red)] transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══ NOS JEUX : la grille des logos ══════════════════════════════════════ */
function Jeux() {
  const { lang } = useLang();
  return (
    <section className="shell band">
      <Titre
        titre={lang === "en" ? "Our games" : "Nos jeux"}
        texte={lang === "en" ? "One main roster per title, from the MOBA to the FPS." : "Un roster principal par titre, du MOBA au FPS."}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {PROGRAMMES.map((prog, i) => (
          <Reveal key={prog.href} delay={i * 0.05}>
            <Link href={prog.href} className="surface lift group grid h-[120px] place-items-center px-6 md:h-[140px]">
              <LogoJeu prog={prog} className="h-12 text-[26px] md:h-14 md:text-[30px]" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══ RESULTATS : les cartes de position ══════════════════════════════════ */
function Resultats({ resultats, palmares }: { resultats: Resultat[]; palmares: Palmares }) {
  const { lang } = useLang();
  const loc = lang === "en" ? "en-CA" : "fr-CA";
  const chiffres: Array<{ v: ReactNode; l: string; texte?: boolean }> = [
    { v: <><NumberTicker value={palmares.cashprize} locale={loc} /> $</>, l: lang === "en" ? "Won in tournaments" : "Gagnés en tournoi" },
    { v: <NumberTicker value={palmares.premieres} locale={loc} />, l: lang === "en" ? "First places" : "Premières places" },
    { v: <NumberTicker value={palmares.titresLan} locale={loc} />, l: lang === "en" ? "LAN titles" : "Titres en LAN" },
    { v: lang === "en" ? "Community of the year" : "Communauté de l'année", l: DISTINCTION.par, texte: true },
  ];
  return (
    <section className="shell band pt-0">
      <Titre
        titre={lang === "en" ? "The record" : "Le palmarès"}
        texte={
          lang === "en"
            ? "Every podium since our first LAN. Everything is public, losses included."
            : "Chaque podium depuis notre première LAN. Tout est public, défaites comprises."
        }
        action={<LienSection href="/hall-of-fame">{lang === "en" ? `All ${palmares.titres}` : `Les ${palmares.titres}`}</LienSection>}
      />
      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {chiffres.map((c, i) => (
          <Reveal key={c.l} delay={i * 0.04} className="surface p-5 md:p-6">
            <p className={`fiche-valeur ${c.texte ? "!text-[clamp(1.15rem,1.8vw,1.5rem)] !leading-tight" : ""}`}>{c.v}</p>
            <p className="ligne mt-3">{c.l}</p>
          </Reveal>
        ))}
      </div>
      <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
        {[...resultats].reverse().map((r, i) => (
          <Reveal key={r.id} delay={Math.min(i, 6) * 0.04} className="w-[220px] shrink-0 snap-start">
            <div
              className={`flex h-full flex-col rounded-[var(--r-lg)] border p-5 ${
                r.rang === 1 ? "border-[color:var(--red)] bg-[rgba(225,25,45,0.08)]" : "border-[color:var(--stroke-2)] bg-[color:var(--surface)]"
              }`}
            >
              <span className={`badge self-start ${r.rang === 1 ? "" : "badge-sombre"}`}>{rangTexte(r, lang)}</span>
              <span className="h-card mt-4">{r.court}</span>
              <span className="mt-1 text-[13px] text-[color:var(--t-3)]">{r.quand}</span>
              <span className="mt-auto pt-5 text-[18px] font-extrabold tabular-nums text-[color:var(--red-lift)]">{r.cashprize ?? "—"}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══ NOUVELLES : des cartes avec photo ═══════════════════════════════════ */
const ARTICLE_LAN_ETS =
  "https://www.montrealgaming.com/esports-news/moba/league-of-legends-quebec/league-of-legends-lan-ets-2026/";
const ARTICLE_CS = "https://thirdsite.org/deathmark-esports-enters-cs-with-canadian-roster/";

type Nouvelle = {
  badge: string;
  titre: Copy;
  resume: Copy;
  image: string;
  position?: string;
  href: "/hall-of-fame" | "/equipes/league-of-legends" | `https://${string}`;
  source: string;
};

const NOUVELLES: Nouvelle[] = [
  {
    badge: "12.2026",
    titre: { fr: "Première saison, première finale en NA Premier", en: "First season, first NA Premier final" },
    resume: {
      fr: "Les Crown Defenders vont au bout de la première saison d'ESClub NA Premier. CE l'emporte 0-3 en finale.",
      en: "The Crown Defenders reach the end of the first ESClub NA Premier season. CE takes the final 0-3.",
    },
    image: PHOTOS.concentration,
    href: "/hall-of-fame",
    source: "DME",
  },
  {
    badge: "10.2026",
    titre: { fr: "DME championne de l'Aegis Challengers League", en: "DME wins the Aegis Challengers League" },
    resume: {
      fr: "Reconstruit autour de Karsiak, le nouveau cinq remporte l'ACL Summer 2026 sans perdre une manche en finale.",
      en: "Rebuilt around Karsiak, the new five wins ACL Summer 2026 without dropping a game in the final.",
    },
    image: PHOTOS.victoire,
    href: "/equipes/league-of-legends",
    source: "DME",
  },
  {
    badge: "09.2026",
    titre: { fr: "DME entre en Counter-Strike 2", en: "DME enters Counter-Strike 2" },
    resume: { fr: "Un roster canadien et un objectif : ESEA Main, puis Advanced.", en: "A Canadian roster and one goal: ESEA Main, then Advanced." },
    image: "/medias/cs2/roster-cs2.webp",
    position: "50% 60%",
    href: ARTICLE_CS as `https://${string}`,
    source: "Third Site",
  },
  {
    badge: "05.2026",
    titre: { fr: "Champions de la LAN ÉTS 2026", en: "LAN ÉTS 2026 champions" },
    resume: {
      fr: "Quatre équipes DME engagées, un titre arraché 2-1 en finale contre Apex Mission Impossible.",
      en: "Four DME teams entered, a title taken 2-1 in the final over Apex Mission Impossible.",
    },
    image: PHOTOS.equipe,
    href: ARTICLE_LAN_ETS as `https://${string}`,
    source: "Montreal Gaming",
  },
];

function Nouvelles() {
  const { lang } = useLang();
  return (
    <section className="shell band pt-0">
      <Titre titre={lang === "en" ? "Latest from DME" : "Les dernières de DME"} texte={lang === "en" ? "Results, rosters and press." : "Résultats, rosters et presse."} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {NOUVELLES.map((n, i) => {
          const externe = n.href.startsWith("http");
          const contenu = (
            <>
              <span className="relative block aspect-[16/10] overflow-hidden">
                <Image src={n.image} alt="" fill unoptimized sizes="(min-width: 1280px) 25vw, 50vw" className="carte-image object-cover" style={{ objectPosition: n.position }} />
                <span className="badge absolute bottom-3 left-3">{n.badge}</span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-[15px] font-extrabold uppercase leading-snug tracking-[0.01em]">{pick(n.titre, lang)}</span>
                <span className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[color:var(--t-2)]">{pick(n.resume, lang)}</span>
                <span className="mt-auto flex items-center justify-between pt-4 text-[12px] font-bold text-[color:var(--t-3)]">
                  {n.source}
                  {externe ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
                </span>
              </span>
            </>
          );
          return (
            <Reveal key={n.titre.fr} delay={i * 0.05}>
              {externe ? (
                <a href={n.href} target="_blank" rel="noopener noreferrer" className="surface lift group flex h-full flex-col overflow-hidden">
                  {contenu}
                </a>
              ) : (
                <Link href={n.href as "/hall-of-fame"} className="surface lift group flex h-full flex-col overflow-hidden">
                  {contenu}
                </Link>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ═══ ROSTERS ═════════════════════════════════════════════════════════════ */
function Rosters() {
  const { lang } = useLang();
  return (
    <section className="shell band pt-0">
      <Titre titre={lang === "en" ? "Our rosters" : "Nos rosters"} action={<LienSection href="/equipes">{lang === "en" ? "All teams" : "Les équipes"}</LienSection>} />
      <div className="grid gap-4 md:grid-cols-3">
        {PROGRAMMES.map((prog, i) => (
          <Reveal key={prog.href} delay={i * 0.05}>
            <CarteProgramme prog={prog} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══ HISTOIRE : les chapitres en cartes (comme « Legacy » chez EWC) ══════ */
type Chapitre = { quand: string; titre: Copy; texte: Copy };

const CHAPITRES: Chapitre[] = [
  {
    quand: "2025",
    titre: { fr: "Les premières saisons", en: "The first seasons" },
    texte: {
      fr: "Entrée sur l'Aegis Challenger League et en NACL Open Qualifier. Premier podium en IDM League.",
      en: "Into the Aegis Challenger League and the NACL Open Qualifier. First podium in IDM League.",
    },
  },
  {
    quand: "2025",
    titre: { fr: "Gagner en LAN", en: "Winning on LAN" },
    texte: { fr: "Victoire à la LAN UQTR, titre à la LAN CFPR, finale à la LAN Panda.", en: "A win at LAN UQTR, a title at LAN CFPR, a final at LAN Panda." },
  },
  {
    quand: "2025",
    titre: { fr: "Communauté de l'année", en: "Community of the year" },
    texte: { fr: "Le Gala Esport Québec récompense ce qu'on bâtit autour du jeu.", en: "The Gala Esport Québec rewards what we build around the game." },
  },
  {
    quand: "2026",
    titre: { fr: "La relève s'impose", en: "The next wave arrives" },
    texte: {
      fr: "L'académie remporte l'AVL, trois équipes en Top 8 Aegis, titres CSTJ et CFPR.",
      en: "The academy wins AVL, three teams in the Aegis Top 8, CSTJ and CFPR titles.",
    },
  },
  {
    quand: "05.2026",
    titre: { fr: "Champions de la LAN ÉTS", en: "LAN ÉTS champions" },
    texte: { fr: "2-1 en finale contre Apex Mission Impossible. Le plus gros gain de notre histoire.", en: "2-1 in the final over Apex Mission Impossible. Our biggest prize ever." },
  },
  {
    quand: "06.2026",
    titre: { fr: "À une série de la NACL", en: "One series from the NACL" },
    texte: {
      fr: "Top 4 de l'Open Qualifier, puis 3e du tournoi de promotion, 2-3 contre Blue Otter.",
      en: "Top 4 in the Open Qualifier, then 3rd at the promotion tournament, 2-3 to Blue Otter.",
    },
  },
  {
    quand: "09.2026",
    titre: { fr: "Counter-Strike 2", en: "Counter-Strike 2" },
    texte: { fr: "Un roster canadien en ESEA Main, saison 59.", en: "A Canadian roster in ESEA Main, season 59." },
  },
  {
    quand: "10.2026",
    titre: { fr: "Crown Defenders", en: "Crown Defenders" },
    texte: { fr: "Champions de l'ACL Summer 2026, 3-0 en finale contre 9LE.", en: "ACL Summer 2026 champions, 3-0 in the final over 9LE." },
  },
  {
    quand: "12.2026",
    titre: { fr: "Finale NA Premier", en: "NA Premier final" },
    texte: { fr: "Deuxièmes de la première saison d'ESClub NA Premier.", en: "Runners-up in the first ESClub NA Premier season." },
  },
];

function Histoire() {
  const { lang } = useLang();
  return (
    <section id="histoire" className="shell band scroll-mt-20 pt-0">
      <Titre titre={lang === "en" ? "Our story" : "Notre histoire"} texte={lang === "en" ? "From 2025 to today, in order." : "De 2025 à aujourd'hui, dans l'ordre."} />
      <ol className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
        {CHAPITRES.map((c, i) => (
          <li key={c.titre.fr} className="w-[280px] shrink-0 snap-start">
            <Reveal delay={Math.min(i, 5) * 0.04} className="surface flex h-full flex-col p-6">
              <span className="text-[13px] font-extrabold tabular-nums text-[color:var(--red-lift)]">{c.quand}</span>
              <span className="h-card mt-3">{pick(c.titre, lang)}</span>
              <span className="mt-2 text-[14px] leading-relaxed text-[color:var(--t-2)]">{pick(c.texte, lang)}</span>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ═══ BOUTIQUE : comme « Shop at EWC's Store » ════════════════════════════ */
function Boutique() {
  const { lang } = useLang();
  return (
    <section className="shell band pt-0">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <h2 className="h-section">{lang === "en" ? "Wear the jersey" : "Porte le maillot"}</h2>
          <p className="lede mt-4">
            {lang === "en"
              ? "The jersey our rosters wear on LAN, soon open to the community. The first drop is announced on Discord."
              : "Le maillot de nos rosters en LAN, bientôt ouvert à la communauté. La première vente est annoncée sur le Discord."}
          </p>
          <Link href="/shop" className="pill mt-7">
            {lang === "en" ? "Shop" : "Boutique"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.06} className="grid grid-cols-2 gap-4">
          {[PHOTOS.maillots, PHOTOS.poignees].map((src) => (
            <Link key={src} href="/shop" className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--r-lg)] bg-[color:var(--surface)]">
              <Image src={src} alt="" fill unoptimized sizes="(min-width: 1024px) 25vw, 50vw" className="carte-image object-cover" />
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ═══ VOD ═════════════════════════════════════════════════════════════════ */
function Diffusion({ vods }: { vods: HomeVod[] }) {
  const { lang } = useLang();
  return (
    <section className="shell band pt-0">
      <Titre titre={lang === "en" ? "Watch us play" : "Nous regarder jouer"} />
      <div className="grid gap-4 md:grid-cols-3">
        {vods.map((vod, i) => (
          <Reveal key={vod.id} delay={i * 0.05}>
            <a href={`https://www.youtube.com/watch?v=${vod.youtubeId}`} target="_blank" rel="noopener noreferrer" className="surface lift group block overflow-hidden">
              <span className="relative block aspect-video overflow-hidden">
                <Image src={`https://i.ytimg.com/vi/${vod.youtubeId}/hqdefault.jpg`} alt="" fill unoptimized sizes="(min-width: 768px) 33vw, 100vw" className="carte-image object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[color:var(--red)] shadow-[0_10px_30px_rgba(225,25,45,0.5)] transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-white" aria-hidden />
                  </span>
                </span>
              </span>
              <span className="block p-5">
                <span className="ligne block">{vod.ligue}</span>
                <span className="mt-1.5 block text-[16px] font-extrabold">{vod.matchup}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ═══ PARTENAIRES : les tuiles de logos ═══════════════════════════════════ */
function Partenaires() {
  const { lang } = useLang();
  return (
    <section className="shell band pt-0">
      <Titre titre={lang === "en" ? "Partners" : "Partenaires"} action={<LienSection href="/partenaires">{lang === "en" ? "Become a partner" : "Devenir partenaire"}</LienSection>} />
      <div className="flex flex-wrap gap-4">
        {PARTENAIRES_OFFICIELS.map((p) => (
          <div key={p.nom}>
            <div className="surface grid h-[100px] w-[200px] place-items-center px-6">
              <span className="relative block h-10 w-full">
                <Image src={p.logo} alt={p.nom} fill sizes="160px" className="object-contain" />
              </span>
            </div>
            <p className="ligne mt-2">{lang === "en" ? "Official partner" : "Partenaire officiel"}</p>
          </div>
        ))}
        <div>
          <div className="surface grid h-[100px] w-[260px] place-items-center px-6 text-center">
            <span className="text-[15px] font-extrabold leading-tight">{pick(DISTINCTION.titre, lang)}</span>
          </div>
          <p className="ligne mt-2">{DISTINCTION.par}</p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
export function HomepageClient({ palmares, vods, resultats, match }: Props) {
  return (
    <div className="min-h-screen text-[color:var(--t-1)]">
      <HeroAccueil badge={{ fr: "Champions ACL Summer 2026", en: "ACL Summer 2026 champions" }} />
      <ALaUne match={match} />
      <Jeux />
      <Resultats resultats={resultats} palmares={palmares} />
      <Nouvelles />
      <Rosters />
      <Histoire />
      <Boutique />
      <Diffusion vods={vods} />
      <Partenaires />
    </div>
  );
}
