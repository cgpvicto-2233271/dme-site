/* Les programmes actifs de DME — source unique pour le menu, la homepage et
   la page Equipes. Un roster principal par jeu : les academies ne sont plus
   presentees sur le site. */

type Copy = { fr: string; en: string };

export type Programme = {
  href: "/equipes/league-of-legends" | "/equipes/valorant" | "/equipes/counter-strike";
  jeu: string;
  court: string;
  roster: string;
  circuit: Copy;
  joueurs: string[];
  /** Logo officiel du jeu (fond transparent). Absent : logotype ecrit. */
  logo?: string;
  /** Photo ou visuel du roster pour les cartes. */
  photo: string;
  /** Cadrage de la photo dans les cartes (object-position). */
  cadrage?: string;
  nouveau?: boolean;
};

export const PROGRAMMES: Programme[] = [
  {
    href: "/equipes/league-of-legends",
    jeu: "League of Legends",
    court: "LoL",
    roster: "DME ACL",
    circuit: { fr: "Aegis Challengers League", en: "Aegis Challengers League" },
    joueurs: ["Karsiak", "yuu13", "Moss", "Melke", "Redemption"],
    logo: "/medias/commun/lol-logo.webp",
    photo: "/medias/lan/ets-2026-equipe.webp",
    cadrage: "50% 35%",
  },
  {
    href: "/equipes/valorant",
    jeu: "Valorant",
    court: "Valorant",
    roster: "DME Contenders",
    circuit: { fr: "Valorant Contenders", en: "Valorant Contenders" },
    joueurs: ["Mega", "Alex", "Tchoupi", "Volta", "Libelulle", "Oormy"],
    logo: "/medias/commun/logo-valorant2.webp",
    photo: "/medias/valorant/roster-contenders.webp",
    cadrage: "50% 45%",
  },
  {
    href: "/equipes/counter-strike",
    jeu: "Counter-Strike 2",
    court: "CS2",
    roster: "DME CS2",
    circuit: { fr: "ESEA Main · Saison 59", en: "ESEA Main · Season 59" },
    joueurs: ["VilePickle", "1Grmz", "Coldzy", "Tao", "donPepito"],
    photo: "/medias/cs2/roster-cs2.webp",
    cadrage: "50% 60%",
    nouveau: true,
  },
];

/* Le cinq des Crown Defenders, champions de l'ACL Summer 2026 et finalistes
   de la NA Premier S1. Ordre et roles : affiche officielle « Crown Defenders ». */
export const CINQ_ACL = [
  { role: "Top", nom: "Karsiak" },
  { role: "Jungle", nom: "yuu13" },
  { role: "Mid", nom: "Moss" },
  { role: "ADC", nom: "Melke" },
  { role: "Support", nom: "Redemption" },
] as const;
