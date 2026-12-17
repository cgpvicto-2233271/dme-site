"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageContext";
import type { Programme } from "@/lib/programmes";
import { LogoJeu } from "./logo-jeu";

/* Un roster = une carte : la photo en haut, le logo du jeu pose dessus, puis
   le circuit, le jeu et les joueurs. `compacte` sert au menu. */
export function CarteProgramme({ prog, compacte = false }: { prog: Programme; compacte?: boolean }) {
  const { lang } = useLang();

  return (
    <Link href={prog.href} className="surface lift group flex h-full flex-col overflow-hidden">
      <span className={`relative block overflow-hidden ${compacte ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image
          src={prog.photo}
          alt=""
          fill
          unoptimized
          sizes={compacte ? "300px" : "(min-width: 1024px) 33vw, 100vw"}
          className="carte-image object-cover"
          style={{ objectPosition: prog.cadrage }}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden />
        <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <LogoJeu prog={prog} className={compacte ? "h-6 text-[15px]" : "h-9 text-[22px]"} />
          {prog.nouveau ? <span className="badge">{lang === "en" ? "New" : "Nouveau"}</span> : null}
        </span>
      </span>
      <span className={`flex flex-1 flex-col ${compacte ? "p-4" : "p-5 md:p-6"}`}>
        <span className="ligne">{prog.roster}</span>
        <span className={`h-card mt-1.5 ${compacte ? "!text-[1rem]" : ""}`}>{lang === "en" ? prog.circuit.en : prog.circuit.fr}</span>
        {compacte ? null : (
          <span className="mt-auto flex items-center justify-between gap-4 pt-5 text-[14px] text-[color:var(--t-2)]">
            <span className="truncate">{prog.joueurs.join(" · ")}</span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-[color:var(--t-3)] transition-colors group-hover:text-[color:var(--red)]" aria-hidden />
          </span>
        )}
      </span>
    </Link>
  );
}
