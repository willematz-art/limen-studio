# BIBLE — personnages, décors, lumière

Document à figer **avant** toute génération de start frame. Tout ce qui suit se recolle mot pour mot dans les
prompts : c'est la répétition littérale du même vocabulaire qui tient la cohérence sur 26 plans.

---

## 1. Le principe de cohérence

Un modèle ne « se souvient » pas d'une génération à l'autre. Ce qui tient une continuité, c'est **la répétition
d'un vocabulaire fixe + des ancres visuelles reconnaissables**.

### Le kit matière — dans **tous** les prompts, sans exception

```
wide-plank warm white oak floor, warm off-white walls, oatmeal linen upholstery,
cream wool throws, one rust terracotta accent, brushed brass hardware,
light oak furniture with one dark walnut piece, white-painted wood window frames,
thin unlined linen curtains
```

### Les 4 ancres visuelles

Objets qui reviennent d'un plan à l'autre et signent « c'est la même maison » :

| Ancre | Rôle |
|---|---|
| **La console en noyer foncé** | La surface poussiéreuse. Plans 03, 07, 14, 15, B01. Bois sombre = la poussière se voit. |
| **Le figuier lyre en pot terracotta** | Repère de profondeur au premier plan. Plans 12, 21, 22, 34. |
| **Le canapé lin oatmeal 3 places** | Le meuble du salon. Plans 02, 12, 22, 30, 35. |
| **La fenêtre à rideaux de lin** | **La même fenêtre pour le rayon de soleil ET la route.** Plans 11, 17, 18. |

> Faire de la fenêtre au rayon lumineux **la même** que celle qui donne sur la route est un choix d'écriture, pas
> une économie : la lumière et la saleté entrent par la même ouverture. Ça rend le lien visuel sans un mot.

### La règle de fer

Une image de référence (personnage ou décor) se génère **une fois**, puis sert de base à toutes les images
dérivées. On ne re‑génère jamais un décor depuis zéro : on **édite la plate**.

---

## 2. Personnages

### MAYA — la narratrice
Présente sur 14 plans. Visage net sur **3 seulement** (13, 19, 35) — le reste en dos, nuque, mains, contre‑jour
ou cadre coupé. C'est délibéré : moins de visage net = moins de dérive.

```
American woman, 38 years old, light olive skin, faint freckles across the cheekbones,
dark brown shoulder-length hair with a slight natural wave, often half-tied,
hazel eyes, thin natural brows, soft jawline, small straight nose, no makeup,
plain gold wedding band. Warm, tired, ordinary — not a model.
```

**Garde‑robe — 3 looks, et ils racontent quelque chose**

| Look | Plans | Description | Pourquoi |
|---|---|---|---|
| **A — avant** | 02, 08, 12, 13, 19 (0 → 31 s) | heather grey cotton tee, open oatmeal cardigan, dark straight jeans, cream wool socks | le look du problème, un peu terne |
| **B — après** | 22, 29, 31, 35 (31 → 61 s) | soft cream knit sweater, same dark jeans | **marque le passage du temps** sans une ligne de VO |
| **C — nuit** | 16, 28 | navy cotton sleep tee, hair loose | chambre uniquement |

### PAULA — la sœur
3 plans (04 silhouette, 05, 06). Exposition minimale = risque minimal.
```
American woman, 43 years old, fair skin with slight redness around the nose,
ash blonde hair tied back in a low bun, rounder face than her sister, tired eyes,
no makeup, wearing a soft heather grey sweatshirt, wrapped in a beige waffle throw blanket.
```

### MILO — le chien
2 plans (09, 30). **Le poil est un élément narratif**, pas un figurant : il faut qu'il se voie en contre‑jour.
```
Medium-sized golden retriever mix, cream-gold medium-length coat, visibly shedding,
relaxed body language, no collar tag visible.
```
> Race à poil long et clair **obligatoire** : c'est ce qui rend les poils lisibles dans le contre‑jour du plan 09.

### SILHOUETTE — plan 31
Un partenaire qui traverse le cadre. **Jamais de visage, jamais au point.** Torse et jambes uniquement,
vêtements neutres foncés. Aucune fiche nécessaire.

### Méthode — la planche de référence

Pour Maya et Paula, générer **une planche unique** plutôt qu'un portrait isolé :

```
Character reference sheet of the same woman, four views on a plain light grey background:
front, three-quarter left, profile, and back of the head. Consistent lighting across all four,
neutral expression, full body visible in the front view. [DESCRIPTION PERSONNAGE] [LOOK]
Photorealistic, natural daylight, no stylisation.
```

Puis recadrer chaque vue. C'est **la vue 3/4** qui sert de start frame par défaut : c'est l'angle le plus stable
en image‑to‑video.

Générer une planche **par look** pour Maya (A, B, C) → 3 planches + 1 pour Paula. Contrôle avant de continuer :
poser les planches côte à côte et vérifier que c'est **manifestement la même personne**. Si un doute, on refait.

---

## 3. La maison — 5 espaces

Maison de banlieue américaine, années 1990, rénovée simplement. Habitée, rangée sans être un showroom :
un mug sur la table basse, un plaid froissé, des livres pas alignés. **Le désordre léger est ce qui rend l'UGC
crédible** — une maison parfaite lit comme une pub.

### 3.1 SALON — le décor héros
Plans 02, 12, 17, 18, 21, 22, 26, 30, 31, 34, 35. **Onze plans sur trente‑six : c'est là que se joue la pub.**

```
Wide shot of a lived-in American suburban living room, 9:16 vertical.
Wide-plank warm white oak floor, warm off-white walls. A three-seat oatmeal linen sofa against
the left wall with a crumpled cream wool throw. A dark walnut console table against the right
wall under a framed print. A large fiddle-leaf fig in a terracotta pot in the right foreground.
A low walnut coffee table on a jute rug, one ceramic mug and two books on it.
A tall window in the back wall with white-painted wood frame and thin unlined linen curtains,
open. Late morning light. Photorealistic, shot on a phone, 28mm, natural film grain, no people.
```

**Emplacement de l'Airmega : au sol, à droite du canapé, contre le mur, à ~1 m de la fenêtre.**
Fixer cette position une fois pour toutes — l'appareil doit être **au même endroit** sur les plans 21, 22, 26,
30, 31, 34, 35. Un produit qui se téléporte dans la pièce casse la lecture.

### 3.2 CUISINE — ouverte sur le salon
Plans 08, 10, et en arrière‑plan du 26.
```
Open-plan kitchen seen from the living room, white shaker cabinets, brushed brass handles,
light oak butcher block worktop, a gas range with a black extractor hood, open shelving with
mismatched ceramics, a window above the sink. Warm morning light. Photorealistic, no people.
```
> Ouverte sur le salon : indispensable pour le plan 26 (la fumée de cuisson qui dérive vers l'appareil).
> Sans cette continuité spatiale, le plan ne raconte rien.

### 3.3 ENTRÉE — plan 04
```
Home entryway, warm white oak floor, a white front door with a frosted glass panel half open,
brass hook rail with coats, a narrow runner rug, a console with keys and mail.
Warm afternoon light spilling in from outside, hallway in soft shadow. Photorealistic, no people.
```

### 3.4 CHAMBRE D'AMIS — plans 05, 06
**Volontairement plus froide et plus plate que le reste de la maison.** C'est la pièce où quelqu'un se réveille mal.
```
Small guest bedroom, white iron bed frame, white bedding with a beige waffle throw,
a small north-facing window with a sheer curtain, a nightstand with a glass of water and a
box of tissues, bare walls. Flat, cool, diffuse morning light, no direct sun. Photorealistic, no people.
```

### 3.5 CHAMBRE PRINCIPALE — plans 16, 28
Le point le plus sombre du film.
```
Main bedroom with heavy linen curtains drawn closed, navy bedding, a walnut nightstand with a
book and a small lamp, warm oak floor. Very dim early morning light, only a thin line of
daylight at the edge of the curtains. Low contrast, photorealistic, no people.
```
**Plan 28 (nuit)** : même pièce, variante nuit — l'Airmega au sol au pied du lit, sa lueur d'indicateur seule
source de lumière.

---

## 4. Lumière et ambiance — le plan par bloc

L'ambiance n'est pas décorative : c'est elle qui fait comprendre l'histoire son coupé. Trois états, deux bascules.

| Bloc | Timecode | État | Direction lumière | Étalonnage |
|---|---|---|---|---|
| **1 — Setup** | 0 → 10,97 | Chaud mais **voilé** | matin, latérale douce, halo dans l'air | doré, contraste bas, légère brume |
| **2 — Déni** | 10,97 → 18,43 | Chaud, vivant | cuisine plein jour, puis crépuscule à la fenêtre | doré saturé |
| **3 — Problème** | 18,43 → 24,50 | ❄️ **Froid** | jour couvert, aucune source directe | −10 % saturation, ombres cyan, noirs levés |
| **3b — Le rayon** | 24,50 → 29,92 | **Contraste maximal** | un seul faisceau dur, tout le reste dans l'ombre | contrasté, ombres froides, faisceau chaud |
| **4‑5 — Solution** | 29,92 → 46,93 | Neutre, propre, égal | jour diffus, plusieurs sources | neutre, saturation normale, air net |
| **6a — Nuit** | 46,93 → 49,56 | Nuit | **la lueur de l'appareil seule** | bleu‑noir, un seul point chaud |
| **6b‑7 — Résolution** | 49,56 → 61,47 | Chaud, résolu | fin d'après‑midi, dorée | chaud, doux, saturation pleine |

**Les deux bascules :**
- **18,43 s** — le froid tombe d'un coup, en même temps que la coupure musicale. Bascule franche, pas de fondu.
- **31,08 s** — retour au neutre sur la révélation produit. La lumière se nettoie en même temps que l'air.

> Détail qui change tout dans le bloc 1 : l'air doit être **légèrement laiteux**. Un voile atmosphérique dans les
> zones lumineuses. À demander explicitement dans les prompts : `slight atmospheric haze in the light`.
> Et à retirer complètement après 31,08 s : `clean crisp air, no haze`. C'est le « avant / après » le plus
> subliminal du film, et le plus efficace.

---

## 5. Props de continuité

| Prop | Plans | Note |
|---|---|---|
| Mug en céramique crème | 08, 29 | même mug — relie le café du début à celui de la fin |
| Plaid en laine crème froissé | 02, 12, 35 | même position approximative sur le canapé |
| Sac de voyage en toile | 04 | brun, sanglé, posé au sol |
| Boîte de mouchoirs | 05, 06 | sur la table de chevet de la chambre d'amis |
| Livres sur la table basse | 02, 12, 22, 34 | deux, dont un à couverture rust |
| Rideaux de lin | 11, 17, 18 | **jamais doublés** — il faut que le rayon passe |

---

## 6. Méthode : plates → start frames

1. **Générer 6 plates de décor** (salon jour · cuisine · entrée · chambre d'amis · chambre principale jour ·
   chambre principale nuit), en 9:16, **vides de personnages**, lumière canonique.
2. **Valider** : le kit matière est‑il visible dans chaque plate ? Les ancres sont‑elles là ?
3. **Générer les 4 planches personnages** (Maya A/B/C, Paula).
4. **Décliner les variantes lumière** de la plate salon par édition d'image : version voilée chaude, version
   froide, version rayon dur, version fin d'après‑midi. **Ne pas re‑générer la pièce** — l'éditer.
5. **Composer les start frames** : plate de décor + personnage (+ produit détouré pour les 11 plans produit),
   par édition d'image plutôt que par génération.

Cet ordre est ce qui distingue une pub cohérente d'une suite de belles images sans rapport.

---

## 7. Validation avant de passer aux start frames

- [ ] Les 4 planches personnages posées côte à côte : **manifestement la même personne** sur chaque planche.
- [ ] Les 6 plates de décor : même sol, mêmes murs, mêmes matières. Une plate qui jure = à refaire.
- [ ] La console en noyer est bien **sombre et mate** (une console claire tue le plan poussière).
- [ ] Les rideaux du salon sont **fins et non doublés** (sinon pas de faisceau au plan 18).
- [ ] La cuisine est visiblement **ouverte** sur le salon (sinon le plan 26 ne raconte rien).
- [ ] La chambre d'amis est **plus froide et plus plate** que le reste de la maison.
- [ ] Position de l'Airmega arrêtée et notée : **au sol, à droite du canapé, contre le mur**.
- [ ] Les 3 looks de Maya sont générés et distincts.

Une fois cette liste cochée : `PROMPTS.md` §1 pour les composites produit, puis les 36 start frames.
