"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { useLang, type Lang } from "@/components/LanguageContext";
import { DEVISE, EMAIL_CONTACT, FONDATION, MISSION } from "@/lib/marque";

type Copy = { fr: string; en: string };
type Lien = { href: string; label: Copy };

const SOCIALS = [
  { name: "Discord", url: "https://discord.gg/Zu4FP5pU9M" },
  { name: "Twitch", url: "https://www.twitch.tv/deathmarkesport" },
  { name: "X", url: "https://x.com/DeathMarkEsport" },
  { name: "Instagram", url: "https://www.instagram.com/deathmarkesports/" },
  { name: "YouTube", url: "https://www.youtube.com/@DeathMarkEsport" },
  { name: "TikTok", url: "https://tiktok.com/@deathmarkesport" },
] as const;

const COLONNES: { titre: Copy; liens: Lien[] }[] = [
  {
    titre: { fr: "Organisation", en: "Organisation" },
    liens: [
      { href: "/equipes", label: { fr: "Équipes", en: "Teams" } },
      { href: "/hall-of-fame", label: { fr: "Palmarès", en: "Record" } },
      { href: "/staff", label: { fr: "Direction", en: "Leadership" } },
    ],
  },
  {
    titre: { fr: "Nous rejoindre", en: "Join us" },
    liens: [
      { href: "/recrutement", label: { fr: "Recrutement", en: "Tryouts" } },
      { href: "/staff#postes", label: { fr: "Rejoindre le staff", en: "Join the staff" } },
      { href: "/partenaires", label: { fr: "Partenariats", en: "Partnerships" } },
    ],
  },
  {
    titre: { fr: "Communauté", en: "Community" },
    liens: [
      { href: "/social", label: { fr: "Réseaux", en: "Socials" } },
      { href: "/shop", label: { fr: "Boutique", en: "Shop" } },
      { href: "/contact", label: { fr: "Contact", en: "Contact" } },
    ],
  },
];

const LEGAL: Lien[] = [
  { href: "/mentions-legales", label: { fr: "Mentions légales", en: "Legal notice" } },
  { href: "/confidentialite", label: { fr: "Confidentialité", en: "Privacy" } },
  { href: "/conditions-utilisation", label: { fr: "Conditions", en: "Terms" } },
];

const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);

/* Le pied de page, comme celui d'EWC : un filet de feu, puis le plan du site
   en capitales grasses sur fond sombre. */
export default function Footer() {
  const { lang } = useLang();

  return (
    <footer className="mt-[clamp(2rem,4vw,3rem)] bg-[#0d0d0f]">
      <div className="filet-feu" aria-hidden />

      <div className="shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))] lg:gap-10">
        <div className="md:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/logo/logo-dme.png" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
            <span className="leading-none">
              <span className="block text-[22px] font-extrabold tracking-[-0.03em]">DME</span>
              <span className="mt-1.5 block whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.04em] text-[color:var(--t-3)]">{DEVISE}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-[38ch] text-[14px] leading-relaxed text-[color:var(--t-3)]">{pick(MISSION, lang)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/partenaires" className="pill">
              {lang === "en" ? "Partner with us" : "Devenir partenaire"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={`mailto:${EMAIL_CONTACT}`} className="pill-ghost">
              <Mail className="h-4 w-4" aria-hidden />
              {lang === "en" ? "Email" : "Courriel"}
            </a>
          </div>
        </div>

        {COLONNES.map((col) => (
          <div key={col.titre.fr}>
            <p className="ligne">{pick(col.titre, lang)}</p>
            <ul className="mt-4 space-y-2.5">
              {col.liens.map((lien) => (
                <li key={lien.href}>
                  <Link href={lien.href} className="text-[13px] font-extrabold uppercase tracking-[0.03em] text-[color:var(--red-lift)] transition-colors hover:text-white">
                    {pick(lien.label, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="ligne">{lang === "en" ? "Follow us" : "Nous suivre"}</p>
          <ul className="mt-4 space-y-2.5">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-[0.03em] text-[color:var(--red-lift)] transition-colors hover:text-white"
                >
                  {s.name}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--stroke)]">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-6 text-[12px] font-bold uppercase tracking-[0.03em] text-[color:var(--t-3)]">
          <span>
            © {new Date().getFullYear()} DeathMark Esport · Est. {FONDATION} · Québec
          </span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="transition-colors hover:text-white">
                  {pick(lien.label, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
