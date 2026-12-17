"use client";

import { EntetePage, Titre } from "@/components/arene/entete";
import { LogoJeu } from "@/components/arene/logo-jeu";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactDiscord } from "@/components/ContactDiscord";
import type { ReactNode } from "react";
import { useLang, type Lang } from "@/components/LanguageContext";
import { DISCORD_SERVEUR, RECRUTEURS, type Recruteur } from "@/lib/marque";
import { PROGRAMMES } from "@/lib/programmes";
import { fadeUp, stagger, viewport } from "@/lib/motion";

type Copy = { fr: string; en: string };

const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);

/* Exigences, responsable et message type par jeu. Toutes les candidatures
   passent par Discord, en message prive au responsable du programme. */
type Candidature = { recruteur: Recruteur; exigences: Copy; attentes: Copy[]; intro: Copy; message: Copy[] };

const CANDIDATURES: Record<string, Candidature> = {
  "/equipes/league-of-legends": {
    recruteur: RECRUTEURS.coussinho,
    exigences: {
      fr: "Master+ en SoloQ, Challenger visé. Rôle fixe, pool de champions profond, disponible pour des scrims réguliers.",
      en: "Master+ in SoloQ, Challenger target. Fixed role, deep champion pool, available for regular scrims.",
    },
    attentes: [
      { fr: "Présent à chaque scrim et chaque match officiel", en: "Present at every scrim and official match" },
      { fr: "Ouvert à la critique, en review comme en jeu", en: "Open to feedback, in review and in game" },
      { fr: "Un vrai travail en SoloQ entre les séances", en: "Real SoloQ work between sessions" },
    ],
    intro: {
      fr: "Coussinho, manager de nos équipes T2 et T3 League of Legends, lit chaque candidature. Ton parcours en compétition compte plus que ton op.gg.",
      en: "Coussinho, manager of our T2 and T3 League of Legends teams, reads every application. Your competitive track record counts more than your op.gg.",
    },
    message: [
      { fr: "Candidature League of Legends, DME", en: "League of Legends application, DME" },
      { fr: "Riot ID :", en: "Riot ID:" },
      { fr: "Rang SoloQ actuel et peak :", en: "Current and peak SoloQ rank:" },
      { fr: "Rôle et trois champions principaux :", en: "Role and three main champions:" },
      { fr: "Expérience en compétition (ligues, équipes, résultats) :", en: "Competitive experience (leagues, teams, results):" },
      { fr: "Lien Leaguepedia (Fandom) ou Liquipedia :", en: "Leaguepedia (Fandom) or Liquipedia link:" },
      { fr: "Lien op.gg :", en: "op.gg link:" },
      { fr: "Soirs dispos pour les scrims :", en: "Evenings available for scrims:" },
      { fr: "Ce que tu viens chercher chez DME :", en: "What you're looking for at DME:" },
    ],
  },
  "/equipes/valorant": {
    recruteur: RECRUTEURS.jarsiss,
    exigences: {
      fr: "Immortal+ minimum, Radiant visé. Rôle fixe, communication structurée, engagement à long terme.",
      en: "Immortal+ minimum, Radiant target. Fixed role, structured comms, long-term commitment.",
    },
    attentes: [
      { fr: "Des calls clairs, même quand la game va mal", en: "Clear calls, even when the game goes wrong" },
      { fr: "Présent aux pratiques et aux officiels", en: "Present at practices and officials" },
      { fr: "Du travail individuel sur ton aim et tes agents", en: "Individual work on your aim and agents" },
    ],
    intro: {
      fr: "Jarsiss gère le recrutement Valorant. Dis-lui surtout où tu as déjà joué en équipe : c'est ce qui fait la différence.",
      en: "Jarsiss runs Valorant recruitment. Above all, say where you've already played as a team: that's what makes the difference.",
    },
    message: [
      { fr: "Candidature Valorant, DME Contenders", en: "Valorant application, DME Contenders" },
      { fr: "Riot ID :", en: "Riot ID:" },
      { fr: "Rang actuel et peak :", en: "Current and peak rank:" },
      { fr: "Rôle et agents joués :", en: "Role and agents played:" },
      { fr: "Lien tracker.gg :", en: "tracker.gg link:" },
      { fr: "Expérience en équipe (Premier, ligues, tournois) :", en: "Team experience (Premier, leagues, tournaments):" },
      { fr: "Lien Liquipedia ou VLR.gg, si tu en as un :", en: "Liquipedia or VLR.gg link, if you have one:" },
      { fr: "Disponibilités :", en: "Availability:" },
    ],
  },
  "/equipes/counter-strike": {
    recruteur: RECRUTEURS.jarsiss,
    exigences: {
      fr: "Rôle défini et disponible pour la saison ESEA. Un profil FACEIT actif est exigé.",
      en: "Defined role and available for the ESEA season. An active FACEIT profile is required.",
    },
    attentes: [
      { fr: "Engagé pour toute la saison ESEA", en: "Committed for the whole ESEA season" },
      { fr: "La maîtrise de ton rôle et de tes utilitaires", en: "Command of your role and your utility" },
      { fr: "Ponctuel aux pratiques comme aux officiels", en: "On time for practices and officials alike" },
    ],
    intro: {
      fr: "Jarsiss s'occupe aussi du roster CS2. Sans profil FACEIT à jour, la candidature n'est pas étudiée.",
      en: "Jarsiss also handles the CS2 roster. Without an up-to-date FACEIT profile, the application isn't reviewed.",
    },
    message: [
      { fr: "Candidature CS2, saison ESEA", en: "CS2 application, ESEA season" },
      { fr: "Pseudo FACEIT et lien du profil :", en: "FACEIT name and profile link:" },
      { fr: "Niveau et ELO FACEIT :", en: "FACEIT level and ELO:" },
      { fr: "Rôle (entry, AWP, IGL, support, lurk) :", en: "Role (entry, AWP, IGL, support, lurk):" },
      { fr: "Ligues déjà jouées (ESEA, autres) :", en: "Leagues already played (ESEA, other):" },
      { fr: "Lien Liquipedia, si tu en as un :", en: "Liquipedia link, if you have one:" },
      { fr: "Disponible pour toute la saison ? :", en: "Available for the whole season?:" },
      { fr: "Ce que tu viens chercher chez DME :", en: "What you're looking for at DME:" },
    ],
  },
};

const CRITERES = [
  {
    titre: { fr: "Niveau et constance.", en: "Level and consistency." },
    texte: {
      fr: "Rang actuel, parties récentes, régularité sur plusieurs semaines. Un bon split vaut plus qu'un bon match.",
      en: "Current rank, recent games, consistency over several weeks. A good split counts more than one good game.",
    },
  },
  {
    titre: { fr: "Mentalité.", en: "Mindset." },
    texte: {
      fr: "Coachable, fiable, ponctuel. Un joueur qui reçoit la critique sans ego progresse ; on prend soin de ton équilibre en retour.",
      en: "Coachable, reliable, punctual. A player who takes feedback without ego improves; we look after your balance in return.",
    },
  },
  {
    titre: { fr: "Le bon fit.", en: "The right fit." },
    texte: {
      fr: "Rôle, horaires, langue, objectifs : tout doit s'aligner. Le meilleur joueur n'est pas toujours le bon choix.",
      en: "Role, schedule, language, goals: everything has to line up. The best player isn't always the right pick.",
    },
  },
] as const;

const ETAPES = [
  { fr: "Candidature", en: "Application" },
  { fr: "Tryout", en: "Tryout" },
  { fr: "Décision", en: "Decision" },
] as const;

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div variants={fadeUp(delay, 20)} initial="hidden" whileInView="visible" viewport={viewport.once} className={className}>
      {children}
    </motion.div>
  );
}

export function RecrutementClient() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen text-[color:var(--t-1)]">
      {/* ── Ouverture ────────────────────────────────────────────────── */}
      <EntetePage
        ligne={lang === "en" ? "Tryouts · Open" : "Recrutement · Ouvert"}
        image={{ src: "/medias/lan/ets-2026-concentration.webp", alt: lang === "en" ? "DME players focused mid-match" : "Joueurs DME concentrés en plein match" }}
        titre={lang === "en" ? "Join a DME roster." : "Rejoins un roster DME."}
        texte={
          lang === "en"
            ? "Pick your game and send one complete direct message on Discord to the person in charge of that roster. No form: a real person reads every application."
            : "Choisis ton jeu et envoie un message privé complet sur Discord au responsable du roster. Pas de formulaire : chaque candidature est lue par une vraie personne."
        }
        bas={
          <motion.ol variants={stagger(0.08, 0.3)} initial="hidden" animate="visible" className="grid grid-cols-3 gap-x-6 lg:max-w-[52rem] lg:gap-x-10">
            {ETAPES.map((e, i) => (
              <motion.li key={e.fr} variants={fadeUp(0, 14)} className="fiche">
                <span className="monument text-[clamp(2rem,3.4vw,2.8rem)] !leading-none !text-[color:var(--red)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="ligne mt-3 block !text-[10px] !text-[color:var(--t-1)]">{pick(e, lang)}</span>
              </motion.li>
            ))}
          </motion.ol>
        }
      />

      {/* ── Les candidatures ─────────────────────────────────────────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {PROGRAMMES.map((prog, i) => {
            const candidature = CANDIDATURES[prog.href];
            return (
              <Reveal key={prog.href} delay={i * 0.06}>
                <article className="surface flex h-full flex-col overflow-hidden">
                  <div
                    className="relative grid aspect-[16/9] place-items-center overflow-hidden"
                    style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(236,231,224,0.12), transparent 70%), radial-gradient(70% 45% at 50% 100%, rgba(225,25,45,0.24), transparent 70%)" }}
                  >
                    <span className="m-brique absolute inset-0 opacity-25 [mask-image:linear-gradient(180deg,#000,transparent)]" aria-hidden />
                    <LogoJeu prog={prog} className="relative h-12 text-[28px]" />
                  </div>
                  <div className="flex flex-1 flex-col border-t border-[color:var(--line)] p-6 md:p-8">
                    <p className="ligne ligne-red !text-[10px]">{prog.roster} · {pick(prog.circuit, lang)}</p>
                    <h2 className="monument monument-md mt-3">{prog.jeu}</h2>
                    {candidature ? (
                      <>
                        <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--t-2)]">{pick(candidature.exigences, lang)}</p>
                        <div className="mt-6">
                          <p className="ligne !text-[10px]">{lang === "en" ? "What we expect from you" : "Ce qu'on attend de toi"}</p>
                          <ul className="mt-2.5 space-y-2">
                            {candidature.attentes.map((point) => (
                              <li key={point.fr} className="flex items-center gap-3 text-[15px] text-[color:var(--t-1)]">
                                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--red)]" aria-hidden />
                                {pick(point, lang)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : null}
                    {candidature ? (
                      <div className="pt-8">
                        <ContactDiscord recruteur={candidature.recruteur} intro={candidature.intro} message={candidature.message} />
                      </div>
                    ) : null}
                    <Link href={prog.href} className="group mt-auto inline-flex items-center gap-2 self-start pt-6 text-[14px] font-semibold text-[color:var(--t-2)] hover:text-[color:var(--t-1)]">
                      {lang === "en" ? "See the roster" : "Voir le roster"}
                      <ArrowRight className="h-4 w-4 text-[color:var(--red)] transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Ce qu'on regarde ─────────────────────────────────────────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <Titre ligne={lang === "en" ? "Selection" : "La sélection"} titre={lang === "en" ? "What we actually look at." : "Ce qu'on regarde vraiment."} />
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {CRITERES.map((c, i) => (
            <Reveal key={c.titre.fr} delay={i * 0.06} className="surface p-6 md:p-8">
              <p className="monument text-[clamp(2.4rem,4vw,3.4rem)] !leading-none !text-[color:var(--red)]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="h-card mt-5">{pick(c.titre, lang)}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--t-2)]">{pick(c.texte, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Benevoles et questions ───────────────────────────────────── */}
      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          <Reveal className="surface flex h-full flex-col p-6 md:p-10">
            <h2 className="h-card">{lang === "en" ? "Not a player? Join the staff." : "Pas joueur ? Rejoins le staff."}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--t-2)]">
              {lang === "en"
                ? "Content, moderation, tournaments, coaching, partnerships: we're opening volunteer roles. Staff applications go to Coussinho, on Discord or by email."
                : "Contenu, modération, tournois, coaching, partenariats : on ouvre des postes bénévoles. Les candidatures staff vont à Coussinho, sur Discord ou par courriel."}
            </p>
            <Link href="/staff#postes" className="group mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold">
              {lang === "en" ? "See open positions" : "Voir les postes ouverts"}
              <ArrowRight className="h-4 w-4 text-[color:var(--red)] transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.06} className="surface flex h-full flex-col p-6 md:p-10">
            <h2 className="h-card">{lang === "en" ? "A question before applying?" : "Une question avant de postuler ?"}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--t-2)]">
              {lang === "en"
                ? "Our Discord is open. Staff answer there, and tryouts are announced there first."
                : "Notre Discord est ouvert. Le staff y répond, et les tryouts y sont annoncés en premier."}
            </p>
            <a href={DISCORD_SERVEUR} target="_blank" rel="noopener noreferrer" className="group mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold">
              {lang === "en" ? "Join the Discord" : "Rejoindre le Discord"}
              <ArrowUpRight className="h-4 w-4 text-[color:var(--red)]" aria-hidden />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
