import type { Programme } from "@/lib/programmes";

/* Le logo officiel du jeu, passe en blanc monochrome sur fond sombre (comme
   la grille des jeux d'EWC). Sans logo fourni, un logotype ecrit. */
export function LogoJeu({ prog, className = "h-10" }: { prog: Programme; className?: string }) {
  if (prog.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- logo vectorise en PNG, taille fixe, filtre CSS
      <img
        src={prog.logo}
        alt={prog.jeu}
        className={`w-auto object-contain [filter:brightness(0)_invert(1)] ${className}`}
        draggable={false}
      />
    );
  }
  return (
    <span
      className={`inline-flex items-center font-black uppercase italic leading-[0.85] tracking-[-0.04em] text-white [font-variation-settings:'wdth'_118] ${className}`}
      style={{ fontSize: "1em" }}
      aria-label={prog.jeu}
    >
      <span className="text-[0.9em]">{prog.jeu}</span>
    </span>
  );
}
