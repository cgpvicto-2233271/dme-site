"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { achievements, nettoyer, rangDe, totauxDe, totauxOrganisation, type Achievement, type GameKey } from "./_data";
import { useLang, type Lang } from "@/components/LanguageContext";
import { DISTINCTION } from "@/lib/marque";
import { fadeUp, stagger, viewport } from "@/lib/motion";
import { EntetePage, Titre } from "@/components/arene/entete";

const GAME_LINKS: Array<{ key: GameKey; label: string }> = [
  { key: "lol", label: "League of Legends" },
  { key: "valorant", label: "Valorant" },
];

/* Le registre complet, defaites comprises. Le rang porte le poids visuel :
   badge rouge pour un titre, sombre pour un podium, contour au-dela. */

const CATEGORIE: Record<string, { fr: string; en: string }> = {
  LAN: { fr: "LAN", en: "LAN" },
  ONLINE: { fr: "En ligne", en: "Online" },
  AEGIS: { fr: "Ligue NA", en: "NA league" },
};

/* Formatage deterministe (meme resultat serveur et navigateur). */
function montant(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function libelleRang(rang: number, lang: Lang) {
  if (rang >= 99) return lang === "en" ? "Played" : "Participation";
  if (lang === "en") return `Position #${rang}`;
  return rang === 1 ? "1re place" : `${rang}e place`;
}

function LigneResultat({ item, index, lang }: { item: Achievement; index: number; lang: Lang }) {
  const rang = rangDe(item);
  const classeBadge = rang === 1 ? "badge" : rang <= 3 ? "badge badge-sombre" : "badge badge-contour";

  return (
    <motion.li
      variants={fadeUp(Math.min(index, 8) * 0.03, 12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport.once}
      className="grid items-center gap-x-6 gap-y-2 px-5 py-4 md:grid-cols-[130px_minmax(0,1fr)_auto] md:px-6"
    >
      <span className={`${classeBadge} justify-self-start`}>{libelleRang(rang, lang)}</span>
      <span className="min-w-0">
        <span className={`block text-[16px] leading-snug ${rang <= 3 ? "font-extrabold text-white" : "font-semibold text-[color:var(--t-2)]"}`}>
          {nettoyer(item.titre)}
        </span>
        <span className="mt-1 block text-[14px] text-[color:var(--t-3)]">{nettoyer(item.sousTitre)}</span>
      </span>
      <span className="flex shrink-0 items-center gap-4">
        <span className="ligne">
          {CATEGORIE[item.category] ? (lang === "en" ? CATEGORIE[item.category].en : CATEGORIE[item.category].fr) : item.category}
        </span>
        {item.cashprize ? <span className="text-[17px] font-extrabold tabular-nums text-[color:var(--red-lift)]">{nettoyer(item.cashprize)}</span> : null}
      </span>
    </motion.li>
  );
}

export default function HallOfFamePage() {
  const { lang } = useLang();
  const t = (fr: string, en: string) => (lang === "en" ? en : fr);
  const [filtre, setFiltre] = useState<GameKey | "all">("all");

  const liste = useMemo(() => (filtre === "all" ? achievements : achievements.filter((a) => a.jeu === filtre)), [filtre]);
  const totaux = useMemo(() => (filtre === "all" ? totauxOrganisation() : totauxDe(liste)), [filtre, liste]);
  const titres = useMemo(() => liste.filter((a) => rangDe(a) === 1), [liste]);

  const parJeu = useMemo(() => {
    const compte: Partial<Record<GameKey, number>> = {};
    achievements.forEach((a) => {
      compte[a.jeu] = (compte[a.jeu] ?? 0) + 1;
    });
    return compte;
  }, []);

  const chiffres = [
    { valeur: `${montant(totaux.cashprize)} $`, libelle: t("Gagnés en tournoi", "Won in tournaments") },
    { valeur: String(totaux.premieres), libelle: t("Premières places", "First places") },
    { valeur: String(totaux.lans), libelle: t("LAN disputées", "LANs played") },
    { valeur: String(liste.length), libelle: t("Résultats publiés", "Published results") },
  ];

  const bouton = (actif: boolean) =>
    `shrink-0 rounded-[var(--r-md)] px-4 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.03em] transition-colors disabled:opacity-35 ${
      actif ? "bg-[color:var(--red)] text-white" : "bg-[color:var(--surface-2)] text-[color:var(--t-2)] hover:text-white"
    }`;

  return (
    <div className="min-h-screen text-[color:var(--t-1)]">
      <EntetePage
        ligne={t("Palmarès · Depuis 2025", "Record · Since 2025")}
        titre={t("Le palmarès", "The record")}
        texte={t(
          "Tout est publié ici, les victoires comme les moins bons résultats. Un palmarès qui cache ses défaites ne vaut rien.",
          "Everything is published here, wins and weaker finishes alike. A record that hides its losses is worth nothing.",
        )}
        image={{ src: "/medias/lan/ets-2026-victoire.webp", alt: t("Les joueurs DME s'enlacent après la victoire", "DME players embrace after the win") }}
        bas={
          <motion.dl variants={stagger(0.06, 0.2)} initial="hidden" animate="visible" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {chiffres.map((c) => (
              <motion.div key={c.libelle} variants={fadeUp(0, 12)} className="surface flex flex-col-reverse p-5 md:p-6">
                <dt className="ligne mt-3">{c.libelle}</dt>
                <dd className="fiche-valeur">{c.valeur}</dd>
              </motion.div>
            ))}
          </motion.dl>
        }
      />

      {/* ── Filtre ─────────────────────────────────────────────────────── */}
      <section className="sticky top-16 z-30 border-y border-[color:var(--stroke)] bg-[color:var(--bg)]/90 backdrop-blur-xl lg:top-0">
        <div className="shell no-scrollbar flex gap-2 overflow-x-auto py-3">
          <button type="button" onClick={() => setFiltre("all")} aria-pressed={filtre === "all"} className={bouton(filtre === "all")}>
            {t("Tout", "All")} ({achievements.length})
          </button>
          {GAME_LINKS.map((jeu) => (
            <button
              key={jeu.key}
              type="button"
              onClick={() => setFiltre(jeu.key)}
              aria-pressed={filtre === jeu.key}
              disabled={!parJeu[jeu.key]}
              className={bouton(filtre === jeu.key)}
            >
              {jeu.label} ({parJeu[jeu.key] ?? 0})
            </button>
          ))}
          <span className="badge badge-contour ml-auto self-center">
            {lang === "en" ? DISTINCTION.titre.en : DISTINCTION.titre.fr}
          </span>
        </div>
      </section>

      {/* ── Les titres ─────────────────────────────────────────────────── */}
      {titres.length > 0 ? (
        <section className="shell pt-12">
          <Titre titre={t(`${titres.length} titres`, `${titres.length} titles`)} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {titres.map((a, i) => (
              <motion.div
                key={a.id}
                variants={fadeUp(Math.min(i, 6) * 0.04, 14)}
                initial="hidden"
                whileInView="visible"
                viewport={viewport.once}
                className="flex flex-col rounded-[var(--r-lg)] border border-[color:var(--red)] bg-[rgba(225,25,45,0.08)] p-5"
              >
                <span className="badge self-start">{/champion/i.test(`${a.badge ?? ""} ${a.titre}`) ? "Champions" : libelleRang(1, lang)}</span>
                <span className="h-card mt-4">{nettoyer(a.titre).replace(/ – .*$/, "")}</span>
                <span className="mt-1 text-[14px] text-[color:var(--t-3)]">{nettoyer(a.sousTitre)}</span>
                {a.cashprize ? <span className="mt-auto pt-4 text-[18px] font-extrabold tabular-nums text-[color:var(--red-lift)]">{nettoyer(a.cashprize)}</span> : null}
              </motion.div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ── Le registre ────────────────────────────────────────────────── */}
      <section className="shell pb-[clamp(3.5rem,6vw,5rem)] pt-12">
        <Titre titre={t("Tous les résultats", "Every result")} />
        {liste.length > 0 ? (
          <ul className="surface divide-y divide-[color:var(--stroke)] overflow-hidden">
            {liste.map((item, index) => (
              <LigneResultat key={item.id} item={item} index={index} lang={lang} />
            ))}
          </ul>
        ) : (
          <p className="surface py-16 text-center text-[15px] text-[color:var(--t-3)]">{t("Aucun résultat publié pour ce jeu.", "No published result for this game yet.")}</p>
        )}

        <div className="surface mt-6 flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
          <div>
            <h2 className="h-section">{t("La prochaine ligne reste à écrire", "The next line is still open")}</h2>
            <p className="lede mt-3">{t("Les rosters recrutent sur tous nos programmes.", "Rosters are recruiting across all our programs.")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/recrutement" className="pill">
              {t("Passer un test", "Try out")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/equipes" className="pill-ghost">
              {t("Les équipes", "The teams")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
