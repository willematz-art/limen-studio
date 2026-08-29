# GÉNÉRATION — les 6 images de décor, prompts assemblés

Prompts **complets et autonomes** : blocs caméra, réalisme et negative déjà intégrés. À coller tels quels.
Ordre impératif : IMG‑1 → IMG‑5, puis **IMG‑6 en dernier, nourrie par les cinq autres**.

---

## ⚠️ Correction de format — les plates sont horizontales

`STARTFRAMES.md` §A demandait les plates en 9:16. **C'est une erreur** : une plate de décor sert de référence, elle
doit montrer **toute la pièce**. Un cadre vertical en coupe la moitié.

- **Plates de décor (IMG‑1 → IMG‑5) : 3:2 horizontal.** Elles n'entrent jamais telles quelles dans le montage.
- **Start frames : 9:16**, obtenues **par recadrage et extension verticale de la plate**, pas par nouvelle génération.
- **IMG‑6, vue du dessus : 5:4 horizontal** — la maison fait 14,40 × 11,40 m, soit un rapport de 1,26.

C'est aussi ce qui garantit la cohérence : les 28 start frames sortent tous du même jeu de 5 plates.

---

## Negative prompt — commun aux 6 images

```
ai look, cgi, 3d render, illustration, digital art, airbrushed, retouched, symmetrical composition,
perfectly centred subject, studio lighting, softbox, rim light, cinematic colour grading, teal and
orange, creamy bokeh, shallow depth of field portrait, glossy surfaces, wet look, staged interior,
showroom, catalogue photo, stock photo, magazine, hdr, oversaturated, lens flare, vignette,
watermark, text, people, person
```

---

## IMG‑0 · NETTOYAGE DE LA PHOTO DE RÉFÉRENCE — la cuisine sans personnage

> À faire **avant** IMG‑1. La photo de référence contient Maya : elle occulte une partie des meubles, du plan de
> travail et du sol. On en extrait d'abord une **plate de cuisine propre**, qui devient la vérité matière de
> toute la maison.
>
> ⚠️ Ce n'est **pas** IMG‑1. Le cadre de la référence est vertical et serré sur le personnage ; IMG‑1 est un plan
> large depuis l'entrée. On ne passe pas de l'un à l'autre par simple édition : IMG‑0 sert de **référence
> matière**, IMG‑1 est une nouvelle image qui s'y conforme.

**Entrée : `maya_ref_01.jpg`. Mode : édition d'image.**

```
Remove the woman from this photograph completely and reconstruct what she was covering: the white
shaker cabinets, the wall and backsplash behind her, the countertop and the dark hardwood floor
where she was standing. Also remove any reflection of her in the stainless steel surfaces.

Change nothing else at all. Keep the exact same camera position, focal length, framing, exposure
and light as the original. Keep every cabinet, handle, tile, appliance and object exactly as it
is: the white shaker cabinets with matte black bar handles, the white subway tile backsplash, the
stainless gas range on the left with its black cast-iron grates, the black knife block on the
counter, the stainless fridge with the water and ice dispenser on the right, the white quartz
countertop, the dark espresso hardwood floor.

An empty kitchen. No people, nobody in the room, no one in frame.
Photorealistic, straight out of camera, no colour grading, no retouching, no restyling.
```

Negative :
```
person, people, human, woman, man, figure, silhouette, hands, face, reflection of a person,
new furniture, restyled kitchen, different cabinets, different handles, added decoration,
staged, catalogue photo, colour grading, retouched, hdr, oversaturated
```

**Générer deux versions :**
1. **cadre identique** à la référence — c'est la preuve que rien n'a bougé ;
2. **version élargie** (outpainting latéral et vers le bas) pour révéler l'îlot, l'évier sous la fenêtre nord et
   le sol — c'est celle qui sert de référence matière à IMG‑1.

**Contrôle :** superposer la version 1 et la référence. Si une poignée a changé de forme, si le nombre de
carreaux a bougé, si le distributeur du frigo s'est déplacé — on refait. C'est la seule pièce dont on possède
la vérité : il n'y a aucune raison de la perdre.

→ enregistrer en `assets/ref/plate_cuisine.jpg`.

---

## IMG‑1 · SALON + SALLE À MANGER + CUISINE — 3:2
Depuis l'entrée (`8,40 · 1,00`), regard nord‑ouest. **L'image la plus importante de la production : 17 plans en dérivent.**

**Entrée : `plate_cuisine.jpg` en référence matière.** Le modèle ne doit pas réinventer la cuisine du fond :
il la reproduit d'après la plate.

```
Using the attached kitchen photograph as the exact reference for the kitchen at the back of the
scene, generate a wide interior of an open-plan American suburban ground floor, seen from the
entrance hall looking north-west across the living room toward a dining area and, beyond it, that
same kitchen. Empty of people, nobody in frame.
Dark espresso-stained hardwood floor throughout, warm off-white walls.

LIVING ROOM in the foreground: a three-seat oatmeal linen sofa against the left wall, its left
cushion pushed into the corner, three mismatched cushions — two oatmeal linen, one rust velvet —
and a cream waffle wool throw half-fallen off the arm with one end trailing on the floor. A jute
rug with one corner turned up on the console side. A low walnut coffee table with a cup ring on
it, a half-full cream stoneware mug set off-centre, and two books — one rust-covered lying flat,
one open and face-down. A dark walnut console table against the right wall with a framed print
above it hanging slightly crooked. A large fiddle-leaf fig in an unglazed terracotta pot, one
lower leaf browned at the tip, the soil dry on top. A floor lamp with a matte black stand and a
linen shade beside the sofa, its cable running along the skirting board instead of behind it. A
walnut TV unit with one drawer not quite closed and a switched-off 55-inch matte black television
on it. Thin unlined linen curtains at the two windows, half drawn on the left one.

Through a 2.7-metre cased opening at the back: a solid oak DINING TABLE for six, four chairs
tucked in and two pulled out at an angle, a black metal pendant above it, a ceramic fruit bowl set
off-centre, and a walnut sideboard against the right wall with an untidy pile of mail on it.

Beyond that the KITCHEN: white shaker cabinets with matte black bar handles, white subway tile
backsplash with light grey grout, white quartz countertops, a stainless gas range with black
cast-iron grates and unwiped grease marks on the tile behind it, a stainless extractor hood, a
stainless American fridge with a water and ice dispenser in the door, a black knife block on the
counter, a grey waffle tea towel folded unevenly over the oven handle, an open cereal box on the
island, two black pendant lights above the island.

LIGHT: late morning. Exposed for the living room, so the far window clips to pure white with no
detail outside and the kitchen at the back sits a stop darker. The corner behind the sofa falls to
near-black and stays there. A faint green cast bounces onto the left wall from the garden.

Shot on an iPhone, 26mm main camera, deep depth of field with only mild background softness,
slight barrel distortion toward the edges, handheld with a barely perceptible tilt. Straight out of
camera: no colour grading, no retouching, no added sharpening. Mild luminance noise in the shadows,
highlights that clip rather than roll off, faint chromatic aberration on high-contrast edges.
A real, unstaged home: objects sit in the state a person last left them in, not arranged. Nothing
centred, nothing symmetrical. Matte surfaces stay matte, no specular highlights on fabric. No
decorative styling, no props placed for the camera.
Eye level, slightly off-axis, the doorway edge intruding on the right of frame. Horizontal 3:2.
```
`CONFORMITÉ` SAL‑01→16 · SAM‑01→07 · CUI‑01→13.
Vérifier en priorité : **plaid tombé · livre ouvert face contre table · cadre de travers · câble le long de la
plinthe · torchon de travers · deux chaises en biais.**
**L'Airmega n'est PAS dans cette image** — il s'ajoute par composite, plus tard, uniquement après 31,08 s.
**Aucun personnage** — les plates de décor sont toujours vides. Les personnages arrivent au stade start frame.

---

## ✅ IMG‑1 livrée — bloc de cohérence pour les pièces suivantes

Le salon, la salle à manger et la cuisine sont validés. **Coller ce bloc dans IMG‑2, IMG‑3, IMG‑4 et IMG‑5**,
et joindre `plate_salon.jpg` en référence : c'est ce qui empêche les autres pièces de partir dans une autre maison.

```
CONSISTENCY WITH THE REFERENCE PHOTOGRAPH OF THIS HOUSE — keep all of this identical:
wide-plank dark espresso hardwood floor with strong grain, matte finish; warm off-white walls with
tall white skirting boards; a flat white ceiling with small round recessed downlights; window
frames painted white with full-length sheer oatmeal linen curtains hung on slim matte black rods;
matte black hardware throughout; dark walnut furniture; oatmeal linen and cream wool textiles with
a single rust accent; soft, even, low-contrast daylight with the windows blown out to white.
```

---

## IMG‑2 · CHAMBRE 1 — confort et moderne — 3:2
Depuis la porte (`9,70 · 2,00`), regard est.

```
A comfortable modern main bedroom in an American suburban house, empty of people, seen from the
doorway. Dark espresso-stained hardwood floor, warm off-white walls, a warm grey wool bouclé rug
running under the bed.

A queen bed against the far wall with a padded oatmeal linen headboard, navy bedding thrown back
on one side only, two mismatched pillows with one crushed flat. A walnut nightstand on each side:
on the left a white ceramic lamp with a linen shade, switched off, and a book lying open and
face-down on the wood; on the right a white charging cable trailing down to the floor. A tall
walnut chest of drawers against the near left wall with one drawer not quite closed. A large
framed abstract canvas on the wall above the bed, hanging very slightly crooked. In the far corner
a taupe upholstered armchair on wooden legs with a jumper thrown over its back.

On the right, an open doorway into a small walk-in DRESSING: two levels of hanging rails with
clothes packed tight and mismatched hangers, shelves of jumpers folded unevenly, a full-length
mirror, a wicker laundry basket half full on the floor with its lid askew. Beside it a second
doorway into a small private BATHROOM: a walk-in shower behind a glass panel with a black slate
tray, a double vanity in white quartz with matte black taps, a mirror with a wall light above it,
two grey towels on a matte black rail, one of them not aligned.

LIGHT: heavy lined linen curtains drawn across the window on the far wall, so the room is dim and
low in contrast. A single thin hard line of daylight escapes at the edge of the curtain and falls
across the floor — exposed for the room, so that line clips to pure white while everything else
sits several stops down. Visible luminance noise in the shadows.

Shot on an iPhone, 26mm main camera, deep depth of field with only mild background softness,
slight barrel distortion toward the edges, handheld with a barely perceptible tilt. Straight out of
camera: no colour grading, no retouching, no added sharpening.
A real, unstaged home: objects sit in the state a person last left them in, not arranged.
Matte surfaces stay matte. No decorative styling.
From the doorway, slightly low, the door frame dark in the left foreground. Horizontal 3:2.
```
`CONFORMITÉ` CH1‑01→12 · DRE‑01→04 · SDP‑01→05 aperçus par leurs portes.
Vérifier : **literie rabattue d'un seul côté · livre face contre bois · câble qui pend · pull sur le fauteuil ·
rideaux tirés.**

---

## IMG‑3 · CHAMBRE 2 — simple, sans salle de bain — 3:2
Depuis la porte (`10,50 · 8,60`), regard nord‑est.

```
A small, plain guest bedroom in an American suburban house, empty of people, deliberately barer
than the rest of the house. Dark espresso-stained hardwood floor, bare warm off-white walls with
a single small framed photograph on the left wall and nothing else.

A double bed with a white wrought-iron frame, white cotton bedding pulled back on one side only,
a beige waffle throw crumpled at the foot. A narrow walnut chest of drawers on the left with a
folded towel and a glass of water on top. A small nightstand beside the bed with a box of tissues,
one tissue pulled out. A white-doored wardrobe with a matte black handle in the far right corner.
No rug, no armchair, no plant, no second picture, no styling of any kind — a room that is used
three times a year.

A small window in the far wall with a plain unlined voile curtain.

LIGHT: the window faces north, so the room has only flat, cool, diffuse daylight with no direct
sun anywhere. Low contrast, slightly grey, noticeably colder and duller than every other room in
the house.

Shot on an iPhone, 26mm main camera, deep depth of field with only mild background softness,
slight barrel distortion toward the edges, handheld with a barely perceptible tilt. Straight out of
camera: no colour grading, no retouching, no added sharpening. Mild luminance noise in the shadows.
A real, unstaged home: objects sit in the state a person last left them in, not arranged.
From the doorway, off-centre, the wardrobe edge cutting the left of frame. Horizontal 3:2.
```
`CONFORMITÉ` CH2‑01→08 **et rien d'autre**. Si le modèle ajoute un tapis, un fauteuil ou une plante, on refait :
c'est le dépouillement de cette pièce qui fait croire que Nora est une invitée.

---

## IMG‑4 · SALLE DE BAIN COMMUNE — 3:2
Depuis la porte (`12,10 · 7,90`), regard sud‑est.

```
A small, ordinary shared family bathroom, empty of people. White subway tile to shoulder height
with light grey grout, warm off-white wall above, dark espresso floor.

A walk-in shower in the far corner behind a plain glass panel with a white tray, a bottle of
shampoo and a bar of soap left on the ledge. A single white basin on a narrow vanity with matte
black taps and a faint limescale mark at the base of the tap. A mirror above it. A glass holding
three mismatched toothbrushes. A white toilet beside the basin. A hand towel hanging crooked on a
matte black rail. A small frosted-glass window high on the right wall.

Nothing decorative: no plant, no candle, no matching storage basket, no folded towel stack.

LIGHT: soft daylight through the frosted window, exposed for the room so the glass panel clips to
pure white. Cool and even, slightly clinical.

Shot on an iPhone, 26mm main camera, deep depth of field, noticeable barrel distortion bending the
tile lines toward the edges, handheld with a barely perceptible tilt. Straight out of camera: no
colour grading, no retouching, no added sharpening.
A real, unstaged home: objects sit in the state a person last left them in, not arranged.
From the doorway, the door frame cutting the left edge. Horizontal 3:2.
```
`CONFORMITÉ` SDC‑01→07.

---

## IMG‑5 · JARDIN, RUE ET VOISINAGE — vue depuis la porte d'entrée — 3:2
Depuis le seuil (`8,00 · −0,20`), regard plein sud.

```
The view from the open front door of an American suburban house, looking straight down the front
path to the street.

A mown front lawn on both sides of a plain paved path, two maples, a garden hose coiled not quite
neatly against the wall on the right, a mailbox at the kerb. A concrete driveway on the left with
a parked car on it. Wheelie bins put out at the kerb on one side only. A pavement, then a two-lane
residential road with cars passing in both directions, then the far pavement and the front lawns
of three houses opposite — clapboard and brick, each with its own driveway, all tidy and well
kept. A clean, maintained middle-class neighbourhood: neither affluent nor run-down.

In the immediate foreground, the white front door standing open with its frosted glass panel and
matte black handle, the paint worn around the lock.

LIGHT: late afternoon, the sun low and behind the camera, so the houses opposite are warmly lit
while the doorway in the foreground is in deep shadow. Exposed for the outside, so the door frame
falls to near-black with visible noise in it.

Shot on an iPhone, 26mm main camera, deep depth of field, slight barrel distortion toward the
edges, handheld with a barely perceptible tilt. Straight out of camera: no colour grading, no
retouching, no added sharpening. Highlights that clip rather than roll off.
A real, unstaged street: nothing arranged for the camera.
Shot from just inside the doorway, the door frame forming a dark border on the left and top of
frame, the path off-centre. Horizontal 3:2.
```
`CONFORMITÉ` EXT‑01→07 · ENT‑05.

---

## IMG‑6 · LA MAISON VUE DU DESSUS, SANS TOIT — 5:4
**À générer en dernier, en donnant au modèle les 5 images précédentes + `maison_plan.png`.**

### Méthode — deux autorités, deux rôles

| Référence | Ce qu'elle impose |
|---|---|
| `maison_plan.png` | **l'implantation** : position des cloisons, des ouvertures, des meubles |
| IMG‑1 → IMG‑5 | **le contenu** : matières, couleurs, mobilier, états |

Le plan dit *où*, les cinq photos disent *quoi*. Ne jamais laisser le modèle inventer l'un ou l'autre.

### Prompt — passe unique (si le modèle accepte 6 références)
```
Using the floor plan image as the exact layout and the five interior photographs as the exact
contents of each room, produce a top-down architectural cutaway of this single-storey suburban
house with the roof removed, seen from directly overhead, the whole floor visible at once, the
interior partition walls standing as clean white edges between the rooms.

Reproduce each room with the same furniture, materials, colours and arrangement as in the
photographs: the open-plan living room, dining room and kitchen along the left and back; the
entrance hall in the middle of the front wall with a corridor running back from it; the main
bedroom in the front-right corner with its dressing room and private bathroom behind it; the
shared bathroom and the smaller, barer second bedroom in the back-right corner.
Dark espresso hardwood floors throughout.

Around the house: the front lawn at the bottom of frame with the paved path from the front door,
the driveway with a parked car on the right, the pavement and the two-lane road with cars, and
the roofs of the houses opposite along the bottom edge. A back garden with a wood deck along the
top edge, a fence, and the neighbours' houses left and right.

Evening: warm interior lighting spilling in each room, cool blue exterior light outside.
Photographic, detailed, readable, like a game level overview map.
No text, no labels, no icons, no floor plan symbols. Horizontal 5:4.
```

### Si le modèle ne tient pas 6 références — passe en deux temps
1. **Passe A — l'implantation.** Générer la vue du dessus à partir du **seul plan**, sans les photos.
   Objectif : que les cloisons, les ouvertures et l'emprise soient justes. Le contenu peut être approximatif.
2. **Passe B — le contenu.** Reprendre le résultat de A en édition d'image, **pièce par pièce**, en injectant à
   chaque fois la photo correspondante : *« replace the contents of the living room with the furniture,
   materials and arrangement of this photograph, keeping the walls and the layout exactly as they are »*.

Plus lent, nettement plus fidèle. C'est la méthode à privilégier si la première passe donne une maison
plausible mais qui n'est pas *la* maison.

### Ce qu'il faut accepter
Aucun modèle ne rendra une vue du dessus pixel‑fidèle aux cinq photos. Compter **4 à 6 tentatives**. Son rôle est
de fixer l'implantation dans la tête de l'équipe et de servir de vignette de référence.
**Le document qui fait foi reste `maison_plan.png`.** Une vue du dessus qui le contredit est fausse, pas le plan.

---

## Contrôle après chaque image

`REALISME.md` §Le test de validation — les 7 questions, dans l'ordre, la première réponse négative arrête l'examen :
source dominante identifiable · fond lisible · sujet en action · défaut de cadre · un objet qui traîne · peau
tenue à 100 % · *est‑ce que je le croirais dans mon fil ?*

Puis `NOMENCLATURE.md` — le tableau de la pièce, ligne par ligne, contre l'image.
