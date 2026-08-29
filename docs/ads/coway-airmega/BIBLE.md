# BIBLE — personnages, décors, lumière

Document à figer **avant** toute génération de start frame. Tout ce qui suit se recolle mot pour mot dans les
prompts : c'est la répétition littérale du même vocabulaire qui tient la cohérence sur 26 plans.

---

## 1. Le principe de cohérence

Un modèle ne « se souvient » pas d'une génération à l'autre. Ce qui tient une continuité, c'est **la répétition
d'un vocabulaire fixe + des ancres visuelles reconnaissables**.

### Le kit matière — dans **tous** les prompts, sans exception

> ⚠️ **Corrigé d'après la photo de référence MAYA.** La cuisine de la référence impose des matières différentes
> de la première version de ce document : sols **foncés** et quincaillerie **noir mat**, pas de chêne clair ni de
> laiton. Toute la maison s'aligne sur la cuisine, pas l'inverse.

```
dark espresso-stained hardwood floors, warm off-white walls, white shaker cabinetry,
matte black hardware, white subway tile backsplash, white quartz countertops,
stainless steel appliances, oatmeal linen upholstery, cream wool throws,
one rust terracotta accent, dark walnut furniture, white-painted wood window frames,
thin unlined linen curtains
```

Le sol foncé est un cadeau pour cette pub : **la poussière s'y voit**. À exploiter sur les plans 03 et 18.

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

**Référence validée** : la photo fournie (cuisine, sweat gris, jean clair). C'est désormais la source de vérité.
→ **À enregistrer dans `assets/ref/maya_ref_01.jpg`** avant toute génération.

**Phénotype relevé sur la référence** — à recoller littéralement dans les prompts :
```
American woman, late thirties, fair skin with a warm undertone and light sun freckling,
dark blonde hair pulled back into a low bun with loose face-framing strands,
hazel-green eyes with a slight hood on the upper lid and pale lashes,
eyebrows naturally darker than her hair, softly arched,
straight narrow nose bridge with a slightly rounded tip,
thinner upper lip and fuller lower lip, oval face, defined cheekbones, narrow chin,
visible fine lines at the outer eyes and between the brows, no makeup,
small gold hoop earrings, a thin gold chain with a tiny pendant.
```

**Garde‑robe — 3 looks, et ils racontent quelque chose**

| Look | Plans | Description | Pourquoi |
|---|---|---|---|
| **A — avant** | 02, 08, 12, 13, 19 (0 → 31 s) | **washed charcoal grey crewneck sweatshirt, light blue straight-leg jeans** (le look de la référence) | le look du problème |
| **B — après** | 22, 29, 31, 35 (31 → 61 s) | soft cream knit sweater, same light blue jeans | **marque le passage du temps** sans une ligne de VO |
| **C — nuit** | 16, 28 | navy cotton sleep tee, hair loose | chambre uniquement |

Le look A vient de la référence : c'est lui qui sert de base à toutes les images dérivées. Les looks B et C se
génèrent **par édition de la référence** (changer le vêtement, garder le visage), jamais depuis zéro.

---

### NORA — la sœur cadette, 30 ans
3 plans (04 silhouette, 05, 06). Exposition minimale, mais c'est elle qui déclenche toute l'histoire.

**La logique de casting.** Deux sœurs, ce n'est pas deux femmes qui se ressemblent vaguement : c'est
**deux ou trois traits partagés, immédiatement lisibles**, et tout le reste différent. Si on partage trop, on
obtient une jumelle ; si on partage trop peu, le lien de parenté ne se lit pas. Les traits partagés doivent être
ceux qu'on remarque en premier sur un visage : **les yeux, la couleur de cheveux, l'arête du nez, la peau.**

| Partagé — à conserver **exactement** | Propre à Nora — à différencier |
|---|---|
| Yeux vert‑noisette, paupière supérieure légèrement tombante, cils clairs | Visage plus rond, joues plus pleines, mâchoire plus douce |
| Peau claire à sous‑ton chaud, taches de rousseur légères sur le nez et les pommettes | Peau plus lisse (elle a 8 ans de moins), front sans ridules |
| Arête du nez droite et fine, pointe légèrement arrondie | Lèvres un peu plus pleines |
| Sourcils plus foncés que les cheveux, arc doux | Cheveux **longs, lâchés, ondulés, raie au milieu** — sa sœur les porte attachés |
| Couleur de cheveux blond foncé | Petites puces d'oreilles dorées (sa sœur porte des créoles), **aucune bague** |

Le contraste **cheveux attachés / cheveux lâchés** fait tout le travail de différenciation à l'écran : on distingue
les deux femmes en un quart de seconde, même en plan large, même de dos. C'est plus efficace qu'un changement
de couleur — et ça préserve la parenté.

**Référence validée** : la photo fournie (cuisine, sweat gris chiné, cheveux longs ondulés).
→ **À enregistrer dans `assets/ref/nora_ref_01.jpg`.**

**Phénotype relevé sur la référence** — ce qui est effectivement passé de la sœur aînée :
```
long wavy dark blonde hair, middle part, sun-lightened ends, visible frizz and flyaways at the crown,
brown eyes, slightly hooded upper lid, pale lashes, fair skin with a warm undertone,
heavy freckling across the nose and cheeks plus scattered small moles, one mole low on the left neck,
light brown eyebrows, slightly sparse at the tails, the left one sitting marginally higher,
straight narrow nose bridge with a rounded tip, fuller lips than her sister, softer rounder jaw,
a small healing blemish on the chin, small gold ball studs, heather grey crewneck sweatshirt
```

Le test de la photo de famille passe : **taches de rousseur, arête du nez, sous‑ton de peau et caractère des
sourcils** sont manifestement de la même famille ; **forme du visage, longueur et port des cheveux, iris plus
foncé et absence de ridules** la distinguent nettement. Rien à corriger.

**État dans la pub** : elle vient de se réveiller congestionnée. Cernes légers, rougeur autour des narines,
cheveux défaits. Pas maquillée.

**Prompt — planche de référence**
```
Character reference sheet, four views of the same woman on a plain light grey background:
front, three-quarter left, profile, back of the head. Consistent soft frontal daylight across all four.

An American woman, 30 years old, the younger sister of the reference woman.
SHARED FAMILY TRAITS, keep these exact: the same hazel-green eyes with a slight hood on the
upper lid and pale lashes; the same fair skin with a warm undertone and light freckling across
the nose and cheekbones; the same straight narrow nose bridge with a slightly rounded tip;
the same eyebrows, naturally darker than her hair, softly arched; the same dark blonde hair colour.

HER OWN TRAITS: a rounder, fuller face than her sister's, softer jawline, slightly fuller lips,
smooth forehead with no lines, long dark blonde hair worn loose with a natural wave and a middle
part, small gold stud earrings, no rings. Faint shadows under the eyes and a slight redness
around the nostrils, as if she has just woken up congested. A small mole below the left jawline.

No makeup, visible skin texture and open pores, one small blemish near the chin, natural facial
asymmetry, a few flyaway hairs. An ordinary woman, not a model.
Wearing a heather grey crewneck sweatshirt.
Photorealistic, soft natural window light, natural film grain, 9:16 vertical.
```

**Anti‑perfection — obligatoire dans le negative prompt de tous les personnages**
```
airbrushed, beauty filter, flawless skin, perfectly symmetrical face, glamour, model, retouched,
plastic skin, instagram filter, glossy skin, porcelain skin, cgi, doll-like, smooth skin
```
> C'est la consigne la plus importante de toute la bible. Un visage sans pores, sans asymétrie et sans une
> imperfection quelque part sonne faux instantanément, et c'est **exactement** ce qu'un évaluateur repère en
> premier. La référence MAYA fonctionne parce qu'elle a des ridules, une peau texturée et un sourire asymétrique.

**Méthode recommandée — partir de la référence, pas de zéro**

Générer Nora en **édition d'image** depuis `maya_ref_01.jpg` donne un résultat bien plus crédible qu'un
text‑to‑image : le modèle hérite du phénotype au lieu de le réinterpréter.
```
Using this photo as the family reference, generate her younger sister, 30 years old.
Keep the eyes, skin tone, freckling, nose bridge and eyebrow shape recognisably the same.
Make her face rounder and fuller, her jawline softer, her lips slightly fuller, her forehead
smooth and unlined. Give her long loose wavy dark blonde hair with a middle part instead of a
bun. Small gold studs instead of hoops. Same natural skin texture and imperfections.
Photorealistic, same lighting and camera as the reference.
```
Puis générer la planche 4 vues **à partir de ce résultat**.

**Le test de la photo de famille.** Avant de valider : poser les deux visages côte à côte et se demander
« est‑ce que je les crois sœurs ? » — pas « est‑ce qu'elles se ressemblent ». Si la réponse est *jumelles*,
accentuer la rondeur du visage et la longueur des cheveux. Si la réponse est *inconnues*, c'est que les yeux ou
la couleur de peau ont dérivé : reprendre l'édition depuis la référence.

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

Générer une planche **par look** pour Maya (A, B, C) → 3 planches + 1 pour Nora. Contrôle avant de continuer :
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
Dark espresso-stained hardwood floor, warm off-white walls. A three-seat oatmeal linen sofa against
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
Open-plan kitchen seen from the living room, white shaker cabinets with matte black bar handles,
white subway tile backsplash, white quartz countertops with a waterfall edge on the island,
a stainless steel gas range, a stainless steel fridge with a water dispenser, a black knife block
on the counter, dark espresso hardwood floor, a window above the sink.
Soft frontal morning light. Photorealistic, no people.
```
> Ouverte sur le salon : indispensable pour le plan 26 (la fumée de cuisson qui dérive vers l'appareil).
> Sans cette continuité spatiale, le plan ne raconte rien.
>
> **C'est le décor de la photo de référence MAYA.** Cette plate ne se génère donc pas : elle s'extrait de la
> référence, éventuellement élargie par outpainting. C'est la seule pièce dont on a déjà l'image.

### 3.3 ENTRÉE — plan 04
```
Home entryway, dark espresso hardwood floor, a white front door with a frosted glass panel half open,
matte black hook rail with coats, a narrow runner rug, a console with keys and mail.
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
| Créoles + chaîne fine or (Maya) | tous ses plans | présentes sur la référence, à conserver |
| Puces d'oreilles or (Nora) | 05, 06 | la différencier de sa sœur jusque dans les bijoux |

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

- [ ] `maya_ref_01.jpg` enregistrée dans `assets/ref/` — c'est la source de vérité de tout le projet.
- [ ] Les 3 planches Maya posées côte à côte : **manifestement la même personne**, et manifestement la femme
      de la référence.
- [ ] **Test de la photo de famille** : Maya et Nora côte à côte. Réponse attendue : *sœurs*. Ni jumelles, ni inconnues.
- [ ] Yeux, taches de rousseur et arête du nez identiques entre les deux. Cheveux, forme du visage et bijoux différents.
- [ ] Aucun visage lisse ou symétrique : pores, ridules, asymétrie et une imperfection visibles sur chaque personnage.
- [ ] Les 6 plates de décor : même sol, mêmes murs, mêmes matières. Une plate qui jure = à refaire.
- [ ] La console en noyer est bien **sombre et mate** (une console claire tue le plan poussière).
- [ ] Les rideaux du salon sont **fins et non doublés** (sinon pas de faisceau au plan 18).
- [ ] La cuisine est visiblement **ouverte** sur le salon (sinon le plan 26 ne raconte rien).
- [ ] La chambre d'amis est **plus froide et plus plate** que le reste de la maison.
- [ ] Position de l'Airmega arrêtée et notée : **au sol, à droite du canapé, contre le mur**.
- [ ] Les looks B et C de Maya sont générés **par édition de la référence**, pas depuis zéro.
- [ ] Sols foncés et quincaillerie noire sur toutes les plates (kit matière corrigé).

Une fois cette liste cochée : `PROMPTS.md` §1 pour les composites produit, puis les 36 start frames.
