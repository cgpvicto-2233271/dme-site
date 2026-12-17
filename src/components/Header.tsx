"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Globe,
  Handshake,
  Home,
  LogIn,
  LogOut,
  Mail,
  Radio,
  Shield,
  ShoppingBag,
  Trophy,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang, type Lang } from "./LanguageContext";
import { PROGRAMMES } from "@/lib/programmes";
import { DISCORD_SERVEUR } from "@/lib/marque";
import { fadeUp, stagger, transition } from "@/lib/motion";
import { CarteProgramme } from "./arene/carte-programme";

export type RoleAcces = "joueur" | "staff" | "coach" | "pending_staff" | "public";

type Props = { role: RoleAcces };
type Copy = { fr: string; en: string };
type Entree = { href: string; label: Copy; icone: LucideIcon };

/* Le rail, comme celui d'EWC : une icone et un mot par destination. */
const ENTREES: Entree[] = [
  { href: "/", label: { fr: "Accueil", en: "Home" }, icone: Home },
  { href: "/equipes", label: { fr: "Équipes", en: "Teams" }, icone: Users },
  { href: "/hall-of-fame", label: { fr: "Palmarès", en: "Record" }, icone: Trophy },
  { href: "/recrutement", label: { fr: "Recrutement", en: "Tryouts" }, icone: UserPlus },
  { href: "/staff", label: { fr: "Direction", en: "Leadership" }, icone: Building2 },
  { href: "/partenaires", label: { fr: "Partenaires", en: "Partners" }, icone: Handshake },
  { href: "/shop", label: { fr: "Boutique", en: "Shop" }, icone: ShoppingBag },
  { href: "/social", label: { fr: "Réseaux", en: "Socials" }, icone: Radio },
  { href: "/contact", label: { fr: "Contact", en: "Contact" }, icone: Mail },
];

const pick = (copy: Copy, lang: Lang) => (lang === "en" ? copy.en : copy.fr);
const estCourant = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export default function Header({ role }: Props) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const { lang, setLang } = useLang();
  const [ouvert, setOuvert] = useState(false);
  const declencheur = useRef<HTMLButtonElement>(null);
  const panneau = useRef<HTMLDivElement>(null);

  const isConnected = role !== "public";
  const canScout = role === "staff" || role === "coach";
  const fermer = useCallback(() => setOuvert(false), []);
  const basculerLangue = () => setLang(lang === "fr" ? "en" : "fr");

  /* Menu mobile : verrouille le scroll, piege le focus, rend le focus au declencheur. */
  useEffect(() => {
    if (!ouvert) return;
    document.body.style.overflow = "hidden";
    panneau.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOuvert(false);
        declencheur.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panneau.current) return;
      const focusables = panneau.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;
      const debut = focusables[0];
      const fin = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === debut) {
        event.preventDefault();
        fin.focus();
      } else if (!event.shiftKey && document.activeElement === fin) {
        event.preventDefault();
        debut.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [ouvert]);

  const logout = useCallback(async () => {
    await fetch("/api/acces/logout", { method: "POST" });
    setOuvert(false);
    router.push("/");
    router.refresh();
  }, [router]);

  const entrees: Entree[] = canScout
    ? [...ENTREES, { href: "/scouting/lol", label: { fr: "Scouting", en: "Scouting" }, icone: Shield }]
    : ENTREES;

  return (
    <>
      {/* ── Rail (grand ecran) ─────────────────────────────────────────── */}
      <aside
        className="fixed inset-y-0 left-0 z-50 hidden w-[var(--rail)] flex-col border-r border-[color:var(--stroke)] bg-[#0d0d0f] lg:flex"
        aria-label={lang === "en" ? "Main navigation" : "Navigation principale"}
      >
        <Link href="/" className="grid h-[92px] shrink-0 place-items-center" aria-label="DME, accueil">
          <Image src="/logo/logo-dme.png" alt="" width={54} height={54} priority className="h-[54px] w-[54px] object-contain" />
        </Link>
        <nav className="no-scrollbar flex-1 overflow-y-auto">
          <ul>
            {entrees.map(({ href, label, icone: Icone }) => {
              const courant = estCourant(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={courant ? "page" : undefined}
                    className={`group relative flex flex-col items-center gap-1.5 px-2 py-3.5 text-center transition-colors ${
                      courant ? "bg-[color:var(--surface-2)] text-white" : "text-[color:var(--t-2)] hover:bg-[color:var(--surface)] hover:text-white"
                    }`}
                  >
                    {courant ? <span className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-[color:var(--red)]" aria-hidden /> : null}
                    <Icone className={`h-[22px] w-[22px] ${courant ? "text-[color:var(--red)]" : ""}`} strokeWidth={1.8} aria-hidden />
                    <span className="text-[11px] font-bold leading-tight">{pick(label, lang)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-[color:var(--stroke)]">
          <button
            type="button"
            onClick={basculerLangue}
            className="flex w-full flex-col items-center gap-1.5 py-3.5 text-[color:var(--t-2)] transition-colors hover:bg-[color:var(--surface)] hover:text-white"
            aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
          >
            <Globe className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden />
            <span className="text-[11px] font-bold">{lang === "en" ? "English" : "Français"}</span>
          </button>
          {isConnected ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="flex w-full flex-col items-center gap-1.5 bg-[color:var(--surface-2)] py-4 text-white transition-colors hover:bg-[color:var(--surface-3)]"
            >
              <LogOut className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden />
              <span className="text-[11px] font-bold">{lang === "en" ? "Sign out" : "Sortir"}</span>
            </button>
          ) : (
            <Link
              href="/connexion"
              className="flex w-full flex-col items-center gap-1.5 bg-[color:var(--red)] py-4 text-white transition-colors hover:bg-[color:var(--red-lift)]"
            >
              <LogIn className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden />
              <span className="text-[11px] font-bold">{lang === "en" ? "Login" : "Connexion"}</span>
            </Link>
          )}
        </div>
      </aside>

      {/* ── Barre (petit ecran) ────────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[color:var(--stroke)] bg-[#0d0d0f]/95 backdrop-blur-xl lg:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/" onClick={fermer} className="flex items-center gap-2.5" aria-label="DME, accueil">
            <Image src="/logo/logo-dme.png" alt="" width={36} height={36} priority className="h-9 w-9 object-contain" />
            <span className="text-[17px] font-extrabold tracking-[-0.02em]">DME</span>
          </Link>
          <button
            ref={declencheur}
            type="button"
            onClick={() => setOuvert((v) => !v)}
            aria-expanded={ouvert}
            aria-controls="dme-menu"
            className="pill-ghost !min-h-10 !px-4"
          >
            {ouvert ? (lang === "en" ? "Close" : "Fermer") : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {ouvert ? (
          <motion.div
            id="dme-menu"
            ref={panneau}
            role="dialog"
            aria-modal="true"
            aria-label={lang === "en" ? "Main menu" : "Menu principal"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition.quick}
            className="fixed inset-0 z-40 overflow-y-auto bg-[color:var(--bg)] pt-16 lg:hidden"
            data-lenis-prevent
          >
            <motion.div variants={stagger(0.04, 0.04)} initial="hidden" animate="visible" className="px-4 py-6">
              <motion.ul variants={fadeUp(0, 12)} className="grid grid-cols-3 gap-2">
                {entrees.map(({ href, label, icone: Icone }) => {
                  const courant = estCourant(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={fermer}
                        aria-current={courant ? "page" : undefined}
                        className={`flex flex-col items-center gap-2 rounded-[var(--r-md)] px-2 py-4 text-center ${
                          courant ? "bg-[color:var(--surface-2)] text-white" : "bg-[color:var(--surface)] text-[color:var(--t-2)]"
                        }`}
                      >
                        <Icone className={`h-6 w-6 ${courant ? "text-[color:var(--red)]" : ""}`} strokeWidth={1.8} aria-hidden />
                        <span className="text-[12px] font-bold">{pick(label, lang)}</span>
                      </Link>
                    </li>
                  );
                })}
              </motion.ul>

              <motion.p variants={fadeUp(0, 12)} className="ligne mt-8">
                {lang === "en" ? "Our rosters" : "Nos rosters"}
              </motion.p>
              <motion.div variants={fadeUp(0, 12)} className="mt-3 grid gap-3">
                {PROGRAMMES.map((prog) => (
                  <div key={prog.href} onClick={fermer}>
                    <CarteProgramme prog={prog} compacte />
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp(0, 12)} className="mt-8 grid grid-cols-2 gap-2">
                <button type="button" onClick={basculerLangue} className="pill-ghost">
                  <Globe className="h-4 w-4" aria-hidden />
                  {lang === "en" ? "Français" : "English"}
                </button>
                {isConnected ? (
                  <button type="button" onClick={() => void logout()} className="pill-ghost">
                    <LogOut className="h-4 w-4" aria-hidden />
                    {lang === "en" ? "Sign out" : "Sortir"}
                  </button>
                ) : (
                  <Link href="/connexion" onClick={fermer} className="pill">
                    <LogIn className="h-4 w-4" aria-hidden />
                    {lang === "en" ? "Login" : "Connexion"}
                  </Link>
                )}
                <a href={DISCORD_SERVEUR} target="_blank" rel="noopener noreferrer" className="pill-ghost col-span-2">
                  Discord
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
