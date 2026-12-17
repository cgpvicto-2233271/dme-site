# DESIGN — DME

> **Direction retenue : L'ARÈNE** (décembre 2026).
> Référence : **esportsworldcup.com**, adapté en sombre. Les affiches 2026
> (`docs/design/planche-2026-12/`) donnent l'ambiance des rendus 3D, jamais la
> mise en page.
> Anti-références : tout décor 3D imité en CSS (couloirs, plinthes, lettres
> extrudées en couches — essayé, rejeté), la sobriété Revio, La Chambre WebGL.

## Le principe

**Un seul moment cinéma, puis de la structure.**

1. **Le hero** est un vrai rendu 3D : le blason DME modélisé et rendu dans
   Blender (Cycles), en boucle vidéo. C'est le seul endroit spectaculaire.
2. **Tout le reste** est un système de cartes net, comme EWC : grotesque très
   grasse, cartes arrondies, vraies photos (LAN, maillots, rosters), grilles de
   logos, cartes de résultats « Position #1 ».

Le spectacle vient des **visuels réels** (rendus, photos), jamais du code qui
imite de la matière.

## Le hero 3D — pipeline Blender

Sources dans `docs/design/blender/` :
- `silhouette.svg`, `rouge.svg`, `argent.svg` : les trois couches du logo,
  vectorisées avec potrace depuis `public/logo/logo-dme.png`.
- `hero.py` : construit la scène (couches extrudées en escalier — laque noire,
  métal rouge, chrome —, éclats d'obsidienne, brume volumétrique, bandes de
  studio pour les reflets, contre-jours rouges) et rend.

```bash
blender -b -P docs/design/blender/hero.py -- --mode still --out <dossier> --w 1920 --h 1080 --samples 200
blender -b -P docs/design/blender/hero.py -- --mode anim  --out <dossier> --w 1600 --h 900  --samples 64 --frames 144
```

Sorties servies : `public/medias/hero/blason.webp` (affiche, repli
`prefers-reduced-motion`) et `public/medias/hero/blason.mp4` (boucle de 6 s).

## Navigation

Rail vertical à gauche sur grand écran (`--rail: 104px`), icône + mot, la
langue et la connexion en bas — comme EWC. Barre en haut + menu plein écran
sur mobile. Le contenu est décalé de `lg:pl-[var(--rail)]` dans le layout.

## Composants (`src/components/arene/`)

| Composant | Rôle |
|---|---|
| `HeroAccueil` | Vidéo du blason, « DeathMark Esport », D·M·E en premier |
| `EntetePage` | En-tête des pages : badge, titre, texte, actions, photo arrondie, chiffres |
| `Titre` | Titre de section + sous-titre + action à droite |
| `CarteProgramme` | Roster : photo, logo du jeu en blanc, circuit, joueurs |
| `LogoJeu` | Logo officiel passé en blanc, ou logotype écrit |

## Type

**Archivo seule** (variable en largeur). Titres en 800, casse de phrase, serrés
(`-0.03em`). Le cri du hero (`.cri`) : 900 italique, largeur 125, capitales.
Étiquettes (`.ligne`) : 12px, 800, capitales, `0.06em`.

## Couleur

```
fond      #0a0a0b
surface   #141416  / #1b1b1e / #232327
filet     rgba(255,255,255,.07) / .13
rouge     #e1192d  — badges, boutons principaux, montants, rang 1
```
Le rouge joue le rôle de l'or d'EWC : un accent, pas un fond.

## Formes

- Cartes : rayon 20px (`--r-lg`), bordure 1px, survol = -4px + bordure plus claire.
- Boutons : rayon 14px, capitales grasses. `.pill` rouge, `.pill-ghost` gris, `.pill-blanc`.
- Badges : rayon 6px (`.badge`, `.badge-sombre`, `.badge-contour`).
- Pied de page : `.filet-feu` (dégradé rouge → orange) au-dessus.

## Interdits

- Imiter de la 3D en CSS (perspective, couches, `preserve-3d`) : un vrai rendu ou rien.
- Afficher une affiche de la planche telle quelle.
- Texte en dégradé, glow décoratif, glassmorphism.
- Emoji comme icône — Lucide uniquement.
- Inventer un résultat : tout vient de `hall-of-fame/_data.ts`.

## Motion

Discrète : fondu + 18px à l'entrée, zoom lent des images au survol. Tout vient
de `@/lib/motion`.
