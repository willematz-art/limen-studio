# MAISON — base de données décor

> **Ce document et `assets/plan/maison_plan.png` font foi.** Toute image générée doit s'y conformer.
> Une position donnée ici ne se renégocie pas d'un plan à l'autre : c'est ce qui empêche le décor de dériver
> sur 28 start frames.

---

## 1. Le plan coté

![Plan coté](assets/plan/maison_plan.png)

Fichiers : `assets/plan/maison_plan.png` (1800 px) · `assets/plan/maison_plan.svg` (vectoriel, éditable).

**Système de coordonnées.** Origine `(0,0)` = **angle sud‑ouest** de la maison. `x` vers l'est, `y` vers le nord,
en mètres. Tout objet, toute caméra, toute ouverture est donnée dans ce repère.

**Orientation.** Plain‑pied de **164 m²** hors œuvre, **14,40 × 11,40 m**, **façade plein sud** sur Maple Street.
Jardin avant au sud entre la maison et la rue, jardin arrière au nord.

---

## 2. Les pièces

| Pièce | x | y | Dimensions | Surface |
|---|---|---|---|---|
| **SALON** | 0 → 7,20 | 0 → 6,00 | 7,20 × 6,00 | 43,2 m² |
| **CUISINE** | 0 → 4,20 | 6,00 → 11,40 | 4,20 × 5,40 | 22,7 m² |
| **SALLE À MANGER** | 4,20 → 8,40 | 6,00 → 11,40 | 4,20 × 5,40 | 22,7 m² |
| **ENTRÉE** | 7,20 → 9,60 | 0 → 3,60 | 2,40 × 3,60 | 8,6 m² |
| **COULOIR** | 7,20 → 9,60 | 3,60 → 6,00 puis 8,40 → 9,60 · 6,00 → 8,40 | largeur 1,20 | 8,7 m² |
| **CHAMBRE 1** | 9,60 → 14,40 | 0 → 4,20 | 4,80 × 4,20 | 20,2 m² |
| ↳ **DRESSING** | 9,60 → 11,40 | 4,20 → 6,00 | 1,80 × 1,80 | 3,2 m² |
| ↳ **SDB PRIVATIVE** | 11,40 → 14,40 | 4,20 → 6,00 | 3,00 × 1,80 | 5,4 m² |
| **CELLIER** | 9,60 → 12,00 | 6,00 → 7,20 | 2,40 × 1,20 | 2,9 m² |
| **SDB COMMUNE** | 12,00 → 14,40 | 6,00 → 8,40 | 2,40 × 2,40 | 5,8 m² |
| **CHAMBRE 2** | 9,60 → 14,40 | 8,40 → 11,40 | 4,80 × 3,00 | 14,4 m² |

**Ouverture salon ↔ salle à manger : 2,70 m sans porte**, de `x 4,80` à `x 7,50` sur le mur `y = 6,00`.
C'est cette ouverture qui rend possible le plan 26 — la fumée de cuisson qui dérive du fond vers l'appareil.
Sans elle, le plan ne raconte rien.

## 3. Les ouvertures

| Rep. | Position | Orient. | Rôle dans le film |
|---|---|---|---|
| **F1** | salon, `x 1,20→3,00`, `y 0` | **SUD** | **LA fenêtre.** Rayon dur de fin d'après‑midi (plan 18) **et** vue sur la rue (plan 11) |
| F2 | salon, `x 4,50→5,70`, `y 0` | SUD | appoint, éclaire l'Airmega |
| F3 | salon, `x 0`, `y 2,40→4,20` | OUEST | lumière chaude de fin de journée (bloc 7) |
| **F4** | cuisine, `x 1,20→2,70`, `y 11,40` | **NORD** | au‑dessus de l'évier. Douce, constante, **jamais de soleil direct** — c'est la lumière des deux photos de référence |
| F5 | cuisine, `x 0`, `y 7,80→9,00` | OUEST | appoint |
| F6 | SAM, `x 5,40→6,90`, `y 11,40` | NORD | porte‑fenêtre sur le jardin arrière |
| F7 | chambre 1, `x 10,80→12,60`, `y 0` | SUD | **rideaux lourds tirés** — c'est un choix, pas une contrainte |
| **F8** | chambre 1, `x 14,40`, `y 1,20→3,00` | **EST** | le trait de jour au bord du rideau, plan 16 |
| F9 | sdb commune, `x 14,40`, `y 6,60→7,50` | EST | verre dépoli |
| **F10** | chambre 2, `x 11,40→13,20`, `y 11,40` | **NORD** | plate et froide — c'est pour ça que Nora s'y réveille mal (plans 05‑06) |
| F11 | sdb privative, `x 14,40`, `y 4,60→5,60` | EST | fenêtre haute |

Porte d'entrée : `x 7,55→8,45`, `y 0`, plein sud, chemin dallé vers le trottoir.

> **La logique lumière découle de l'architecture, pas d'un caprice.** F1 plein sud fait le rayon dur ET donne
> sur la rue : la lumière et la saleté entrent par la même ouverture. F4 plein nord ne prend jamais le soleil,
> ce qui explique la lumière douce et plate des photos de référence. F10 plein nord rend la chambre d'amis
> froide. Rien de tout ça n'est décoratif.

## 4. Positions figées

| Objet | Position (m) |
|---|---|
| **AIRMEGA** | **`5,10 · 0,55`** — au sol, contre le mur sud du salon, 2,10 m à l'est de F1 |
| Canapé 3 pl. | `0,25→1,15` · `1,80→4,80` (contre le mur ouest) |
| Table basse | `2,10→3,60` · `2,70→4,00` |
| Tapis jute 3,5 × 3,5 | `1,10→4,60` · `1,40→4,90` |
| Console noyer | `6,30→7,05` · `2,80→4,90` (contre le mur est du salon) |
| Figuier lyre (pot terracotta) | `6,55 · 1,35`, Ø 0,90 |
| Meuble TV | `0,30→1,70` · `5,05→5,75` |
| Îlot cuisine | `1,90→3,60` · `7,90→9,40` |
| Évier (sous F4) | `1,20→3,60` · `10,45→11,15` |
| Plan + gazinière + frigo | `0,25→0,90` · `6,30→10,90` (mur ouest) |
| Table 6 places | `5,20→7,50` · `7,60→9,50` |
| Lit 160 (ch. 1) | `11,20→13,60` · `1,40→3,80` |
| Commode (ch. 1) | `9,80→10,45` · `1,10→2,90` |
| Tableau (ch. 1) | mur nord, centré `x 12,80` |
| Lit 140 (ch. 2) | `11,70→13,50` · `9,55→11,15` |
| Commode (ch. 2) | `10,00→10,60` · `9,50→10,90` |

**L'Airmega ne bouge jamais.** Il apparaît sur 7 plans (21, 22, 26, 29, 30, 31, 34) plus le teaser B03 :
un produit qui se téléporte dans la pièce casse la lecture immédiatement.

## 5. Caméras

| Plan | Pièce | Position | Regarde vers |
|---|---|---|---|
| 02 | salon | `4,25 · 3,60` | sud |
| 05 · 06 | chambre 2 | `10,15 · 8,82` | nord‑est |
| 08 | cuisine | `3,90 · 8,60` | **ouest** — c'est l'axe des deux photos de référence |
| 11 | salon | `2,40 · 2,55` | sud, vers F1 |
| 13 | salon | `5,60 · 3,50` | ouest |
| 16 | chambre 1 | `9,95 · 1,25` | est |
| 18 | salon | `1,60 · 1,15` | nord‑est, au ras du sol |
| 21 | salon | `3,40 · 2,35` | sud‑est, contre‑plongée basse |
| 22 | salon | `2,40 · 5,50` | sud |
| 28 | chambre 1 | `9,95 · 3,60` | sud‑est |
| 34 | salon | `1,90 · 4,05` | sud‑est |

---

## 6. Les 6 images à produire

Chaque prompt = corps ci‑dessous + `[CAM]` + `[REAL]` (voir `REALISME.md`). Negative = `[NEG]`.
Kit matière (`BIBLE.md` §1) à recoller intégralement dans chacun.

**Le contenu de chaque pièce est arrêté dans `NOMENCLATURE.md`.** Les prompts ci‑dessous en sont la mise en
prose. La ligne `CONFORMITÉ` de chaque image liste les codes qui doivent apparaître : c'est la liste de contrôle
à passer sur le rendu. Un objet en trop est aussi disqualifiant qu'un objet manquant.

> ⚠️ La cuisine existe déjà : c'est le décor des deux photos de référence. **Toute image incluant la cuisine
> doit être construite autour d'elle** — meubles shaker blancs, poignées barre noir mat, crédence métro blanche,
> plan quartz blanc, gazinière et frigo inox avec distributeur d'eau, sol bois espresso foncé. Ce n'est pas une
> suggestion : c'est ce que le spectateur a déjà vu.

### IMG‑1 · SALON + SALLE À MANGER + CUISINE
Une seule image, prise **depuis l'entrée** (`8,40 · 1,00`) regardant nord‑ouest, pour montrer les trois espaces
d'un coup et établir la continuité spatiale.
```
Wide interior of an open-plan American suburban ground floor, seen from the entrance hall looking
north-west across the living room toward a dining area and, beyond it, a kitchen. Empty of people.
Dark espresso hardwood floor throughout, warm off-white walls.
LIVING ROOM in the foreground: a three-seat oatmeal linen sofa against the left wall with one
cushion pushed into the corner and a cream wool throw half-fallen onto the floor; a low walnut
coffee table on a jute rug with a used ceramic mug and two books, one face-down and open; a dark
walnut console table against the right wall with a framed print above it hanging slightly crooked;
a large fiddle-leaf fig in a terracotta pot, one lower leaf browned at the tip. A lamp cable runs
along the skirting board instead of behind it.
A tall window in the far wall on the left, white-painted wood frame, thin unlined linen curtains
pushed to one side.
Through a 2.7-metre cased opening at the back: a DINING TABLE for six, two chairs pushed out at an
angle, and behind it a KITCHEN with white shaker cabinets, matte black bar handles, white subway
tile backsplash, white quartz countertops, a stainless gas range and a stainless fridge with a
water dispenser, a black knife block, a tea towel hanging unevenly over the oven handle.
LIGHT: late morning. Exposed for the living room, so the far window clips to pure white with no
detail outside and the kitchen at the back sits a stop darker. The corner behind the sofa falls to
near-black. A faint green cast bounces onto the left wall from the garden.
A floor lamp with a matte black stand and a linen shade stands beside the sofa, its cable running
along the skirting board. A walnut sideboard against the right wall of the dining area with an
untidy pile of mail on it. Two of the six dining chairs are pulled out at an angle.
FRAMING: eye level, slightly off-axis, the doorway edge intruding on the right of frame.
```
`CONFORMITÉ` — SAL‑01→16 · SAM‑01→07 · CUI‑01→13 vus de loin. **Vérifier : SAL‑02 plaid tombé, SAL‑07 livre
ouvert face contre table, SAL‑09 cadre de travers, SAL‑13 câble le long de la plinthe, CUI‑10 torchon de
travers, SAM‑02 deux chaises en biais.**

### IMG‑2 · CHAMBRE 1 — confort et moderne, avec dressing et sdb
Prise depuis la porte (`9,70 · 2,00`) regardant est.
```
A comfortable modern main bedroom, empty of people, seen from the doorway. Dark espresso hardwood
floor, warm off-white walls. A queen bed against the far wall with a padded oatmeal linen
headboard, navy bedding thrown back on one side only, two mismatched pillows. A walnut nightstand
on each side, one with a book face-down and a small lamp, the other with a phone charging cable
trailing to the floor. A tall walnut chest of drawers on the left wall, one drawer not fully
closed. A large framed abstract print on the wall above the bed, hanging very slightly crooked.
On the right, an open doorway into a small walk-in DRESSING with hanging rails, folded knitwear
and a full-length mirror; beside it, a second doorway into a small private BATHROOM with a walk-in
shower behind glass and a double vanity in white quartz with matte black taps.
LIGHT: heavy linen curtains drawn across the window on the far wall, so the room is dim and low
contrast; a single thin hard line of daylight escapes at the edge of the curtain and falls across
the floor. Exposed for the room, so that line clips to white. Visible noise in the shadows.
In the far corner, a taupe armchair with a jumper thrown over its back. A warm grey wool rug runs
under the bed. A white charging cable hangs from the right-hand nightstand down to the floor.
FRAMING: from the doorway, slightly low, the door frame dark in the left foreground.
```
`CONFORMITÉ` — CH1‑01→12 · DRE‑01→04 · SDP‑01→05 aperçus par leurs portes. **Vérifier : CH1‑02 literie rabattue
d'un seul côté, CH1‑06 livre face contre bois, CH1‑07 câble qui pend, CH1‑11 pull sur le fauteuil,
CH1‑12 rideaux tirés.**

### IMG‑3 · CHAMBRE 2 — simple, sans salle de bain
Prise depuis la porte (`10,50 · 8,60`) regardant nord‑est.
```
A small, simple guest bedroom, empty of people, deliberately plainer than the rest of the house.
Dark espresso hardwood floor, bare warm off-white walls with a single small framed photograph.
A double bed with a white iron frame, white bedding pulled back on one side only, a beige waffle
throw crumpled at the foot. A narrow walnut chest of drawers on the left with a folded towel and a
water glass on top. A small window in the far wall with a plain sheer curtain. No armchair, no rug,
no styling — a room that is only used a few times a year. A box of tissues on the nightstand with
one pulled out.
LIGHT: north-facing window, so flat, cool, diffuse daylight with no direct sun anywhere in the
room. Low contrast, slightly grey, noticeably colder than every other room in the house.
A white-doored wardrobe with a matte black handle in the far right corner, and a small nightstand
beside the bed with a box of tissues, one tissue pulled out.
FRAMING: from the doorway, off-centre, the wardrobe edge cutting the left of frame.
```
`CONFORMITÉ` — CH2‑01→08 et **rien d'autre**. Pas de tapis, pas de fauteuil, pas de plante, pas de second cadre.
Si le modèle en ajoute, on refait : c'est le dépouillement de cette pièce qui fait croire que Nora est une invitée.

### IMG‑4 · SALLE DE BAIN COMMUNE
Prise depuis la porte (`12,10 · 7,90`) regardant sud‑est.
```
A small ordinary shared family bathroom, empty of people. White subway tile to shoulder height,
warm off-white above, dark espresso floor. A walk-in shower in the far corner behind a plain glass
panel, with a bottle of shampoo and a bar of soap left on the ledge. A single white basin on a
narrow vanity with matte black taps, a toothbrush cup, a hand towel hanging unevenly on a matte
black rail. A white toilet beside it. A small frosted-glass window high on the right wall.
Nothing decorative — no plants, no candles, no styling. A slight limescale mark at the base of
the tap.
LIGHT: soft light through the frosted window, exposed for the room so the window panel clips to
white. Cool and even.
FRAMING: from the doorway, wide lens, the door frame cutting the left edge, slight barrel
distortion on the tiles.
```
`CONFORMITÉ` — SDC‑01→07. **Aucune plante, aucune bougie, aucun panier assorti.**

### IMG‑5 · JARDIN AVANT, RUE ET VOISINAGE — vue depuis la porte d'entrée
Prise depuis le seuil (`8,00 · −0,20`) regardant plein sud.
```
The view from the open front door of an American suburban house, looking straight down the front
path to the street. A mown front lawn on both sides of a plain paved path, two maples, a garden
hose coiled not quite neatly against the wall. A concrete driveway on the left with a parked car.
A pavement, then a two-lane residential road with cars passing in both directions, and beyond it
the pavement and the front lawns of three houses opposite — clapboard and brick, tidy, well kept,
each with its own driveway. Wheelie bins out at the kerb on one side. A clean, maintained
neighbourhood, not affluent, not run-down.
LIGHT: late afternoon, sun low and behind the camera, so the houses opposite are lit and the
foreground doorway is in deep shadow. Exposed for outside, so the door frame in the foreground
falls to near-black.
A garden hose coiled not quite neatly against the wall on the right, and a mailbox at the kerb.
FRAMING: shot from just inside the doorway, the door frame forming a dark border on the left and
top of frame, the path off-centre.
```
`CONFORMITÉ` — EXT‑01→07 · ENT‑05 porte au premier plan.

### IMG‑6 · VUE DU DESSUS, SANS TOIT
À générer **en dernier**, une fois IMG‑1 à IMG‑5 validées, pour qu'elle en hérite le contenu.
```
A top-down architectural cutaway of a single-storey suburban house with the roof removed, seen
from directly overhead, orthographic, the whole floor plan visible at once with the interior
partition walls standing as clean white edges between the rooms.
LAYOUT, exactly: a large LIVING ROOM occupying the whole front-left quarter; a KITCHEN in the
back-left corner and a DINING ROOM beside it, both open to the living room through a wide cased
opening; a narrow ENTRANCE HALL in the middle of the front wall with a corridor running back from
it; a large MAIN BEDROOM in the front-right corner with a small dressing room and a private
bathroom behind it; a shared BATHROOM and a smaller SECOND BEDROOM in the back-right corner.
Each room fully furnished and readable from above, dark espresso floors throughout.
Around the house: a mown front lawn at the bottom of frame with a paved path from the front door,
a driveway with a parked car on the right, a pavement and a two-lane road with cars, and the roofs
of houses opposite along the bottom edge. A back garden with a wood deck along the top edge, a
fence, and the neighbours' houses left and right.
Evening, warm interior lighting spilling in each room, cool exterior light outside.
Clean, readable, like a game level overview map. No text, no labels, no icons.
```
> Une vue du dessus générée ne sera **jamais** pixel‑exacte avec les cinq images de pièces. Son rôle est de fixer
> l'implantation dans la tête de tout le monde et de servir de vignette de référence — pas de faire foi.
> **Le document qui fait foi reste `maison_plan.png`.**

---

## 7. Correspondance plans du film → décor

| Décor | Plans du conducteur |
|---|---|
| SALON | 01, 02, 11, 12, 13, 17, 18, 19, 21, 22, 26, 30, 31, 34, 35, B02, B03 |
| CUISINE | 08, 10, 29 |
| SALLE À MANGER | arrière‑plan des plans 22 et 26 |
| ENTRÉE | 04 |
| CHAMBRE 1 | 16, 28 |
| CHAMBRE 2 | 05, 06 |
| SDB COMMUNE | — réserve de b‑roll (aucun plan au conducteur) |
| JARDIN / RUE | 11 (depuis l'intérieur), 04 (contre‑jour de la porte) |

Le salon porte **17 plans sur 36**. C'est là que passe l'essentiel de l'effort : IMG‑1 est l'image la plus
importante de toute la production.
