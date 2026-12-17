import { HomepageClient, type DernierMatch, type Resultat } from "@/components/home/homepage-client";
import { achievements, rangDe, totauxOrganisation, type Achievement } from "@/app/hall-of-fame/_data";

export const vods = [
  { id: "adl", ligue: "ADL / Week 1", matchup: "DME vs Apex White",  youtubeId: "ySYigwawOGE" },
  { id: "ael", ligue: "AEL / Week 1", matchup: "DME vs XG Imps",     youtubeId: "6F_RqpX5HTA" },
  { id: "aml", ligue: "AML / Week 1", matchup: "DME vs Apex Silver", youtubeId: "HOGuCLNiTd0" },
] as const;

/* Les cartes de position de la homepage : les podiums du palmares, du plus
   ancien au plus recent. Seuls l'ordre, le nom court et la periode sont
   choisis ici ; le rang, la bourse et le texte viennent de
   `hall-of-fame/_data.ts`. Les resultats sans date connue (GGL, Eternal)
   n'y figurent pas. */
const PODIUMS: Array<{ id: string; court: string; quand: string }> = [
  { id: "lan-idm",                   court: "IDM League",               quand: "2025" },
  { id: "lan-panda",                 court: "LAN Panda",                quand: "2025" },
  { id: "lan-uqtr",                  court: "LAN UQTR",                 quand: "2025" },
  { id: "lan-cfpr-lol",              court: "LAN CFPR",                 quand: "2025" },
  { id: "avl-champions",             court: "Aegis Vanguard League",    quand: "Spring 2026" },
  { id: "lan-cstj-2026-lol",         court: "LAN CSTJ",                 quand: "2026" },
  { id: "lan-cfpr-2026-lol",         court: "LAN CFPR",                 quand: "2026" },
  { id: "lan-ets-2026-1st",          court: "LAN ÉTS",                  quand: "05.2026" },
  { id: "nacl-summer-promo-2026",    court: "NACL Promotion",           quand: "06.2026" },
  { id: "acl-summer-2026-champions", court: "Aegis Challengers League", quand: "10.2026" },
  { id: "na-premier-s1-2nd",         court: "NA Premier S1",            quand: "12.2026" },
];

function trouver(id: string): Achievement {
  const item = achievements.find((a) => a.id === id);
  if (!item) throw new Error(`Resultat introuvable dans le palmares : ${id}`);
  return item;
}

function lireResultats(): Resultat[] {
  return PODIUMS.map(({ id, court, quand }) => {
    const a = trouver(id);
    return {
      id,
      court,
      quand,
      rang: rangDe(a),
      champion: /champion/i.test(`${a.badge ?? ""} ${a.titre}`),
      cashprize: a.cashprize ?? null,
      detail: `${a.titre.replace(/ – .*$/, "")} : ${a.sousTitre}`,
    };
  });
}

/* Le dernier match joue. Source : Liquipedia, 15 decembre 2026. La bourse
   vient du palmares. */
const gainPremier = trouver("na-premier-s1-2nd").cashprize ?? "";
const DERNIER_MATCH: DernierMatch = {
  ligue: "ESClub NA Premier · Season 1",
  date: "15.12.2026",
  adversaire: "CE",
  score: "0 – 3",
  issue: {
    fr: `Une première saison bouclée en finale. La série nous échappe 0-3, la deuxième place reste : ${gainPremier} et le droit de revenir chercher le titre.`,
    en: `A first season that ended in the final. The series slipped away 0-3, second place stands: $${gainPremier.replace(/\s?\$$/, "")} CAD and the right to come back for the title.`,
  },
};

/* Les chiffres de la page viennent du palmares reel (`hall-of-fame/_data.ts`),
   calcules au build. Rien n'est saisi a la main : si un resultat est ajoute
   la-bas, la homepage se met a jour toute seule et reste vraie. */
function lirePalmares() {
  const ets = trouver("lan-ets-2026-1st");
  return {
    ...totauxOrganisation(),
    etsCashprize: ets.cashprize ?? null,
  };
}

export default function Home() {
  return <HomepageClient palmares={lirePalmares()} vods={[...vods]} resultats={lireResultats()} match={DERNIER_MATCH} />;
}
