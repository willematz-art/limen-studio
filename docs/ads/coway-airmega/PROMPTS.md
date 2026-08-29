# PROMPTS — start frames & animations Kling

---

## 0. Réglages communs

**Kling**
- Générer en **9:16**, recadrer en 4:5 au montage. Composer avec l'action dans la **bande centrale** : les tiers
  haut et bas seront rognés.
- Générer **5 s**, ne garder que **1 à 3 s** (le début du clip). La dérive apparaît dans la seconde moitié.
- **Dynamisme / motion : bas** sur tout plan produit, **moyen** sur l'atmosphère. Jamais au maximum.
- Utiliser le **contrôle caméra** natif (push in / pan / tilt) plutôt que de décrire le mouvement dans le prompt.
- Mode **Professional** si disponible ; 2 à 3 variantes par plan.

**Negative prompt** — à coller sur **toutes** les générations :
```
morphing, warping, distorted logo, changing text, extra buttons, extra fingers, deformed hands,
face drift, flickering, plastic skin, oversaturated, cartoon, 3d render, watermark, subtitles,
camera shake, zoom in and out, duplicated objects
```

**Bible visuelle** — à conserver identique sur tous les start frames :
> Modern American suburban home, warm oak floors, off‑white walls, linen sofa, lived‑in but tidy.
> Natural window light only. Shot on a phone, 28–35 mm equivalent, shallow depth of field, natural film grain,
> neutral flat colour (no stylised grading), photorealistic, candid documentary feel.

**Étalonnage narratif** (au montage, pas dans les prompts) :
`0 → 18,4 s` chaud et doré · `18,4 → 31,1 s` refroidi, −10 % saturation, ombres cyan · `31,1 s → fin` retour au chaud.

---

## 1. Méthode start frame produit — les 11 plans Airmega

Aucune génération libre du produit. Chaîne obligatoire :

1. **Détourage.** Depuis les photos de la fiche Amazon, produire 2 PNG propres de l'AP‑1512HH(W) : **face** et
   **3/4 gauche**. Résolution maximale disponible.
2. **Composite.** Modèle d'édition d'image conservant l'identité (Nano Banana / Flux Kontext / Seedream) —
   prompt type :
   ```
   Place this exact air purifier, completely unchanged, [POSITION] in [SCENE].
   Keep the product's proportions, front ring, top control panel, button layout and the COWAY logo
   exactly as in the reference image. Match the scene's lighting direction and colour temperature onto
   the product; add a soft contact shadow on the floor. Photorealistic, shot on a phone, 9:16 vertical.
   ```
3. **Contrôle.** Zoomer sur le bandeau de commandes et le logo. Boutons ajoutés, logo déformé, anneau ovalisé
   → **on jette et on refait.** C'est le seul contrôle qui compte.
4. **Cadre.** Canvas 9:16, produit dans la bande centrale 4:5.
5. **Kling image‑to‑video**, motion bas, caméra seule.

> Le produit doit être **identique d'un plan à l'autre** : même unité, même angle de logo, mêmes proportions.
> Une seule série de composites, générée dans la foulée, avec le même PNG source.

## 2. Références personnages

Générer **une image de référence par personnage**, réutilisée comme start frame partout où le visage est net.

**REF‑A — la narratrice**
```
Portrait of an American woman, 38 years old, shoulder-length dark brown hair slightly messy,
no makeup, light freckles, grey cotton tee and open beige cardigan. Neutral expression, natural
window light from the left, standing in a living room, shallow depth of field, shot on a phone,
photorealistic, 9:16 vertical.
```

**REF‑B — la sœur**
```
Portrait of an American woman, 43 years old, blonde hair tied back, tired face, slight redness
around the nose, wearing a soft grey sweatshirt, wrapped in a beige throw blanket. Flat morning
light, guest bedroom background, shot on a phone, photorealistic, 9:16 vertical.
```

> Sur les plans où le visage n'est pas net (dos, nuque, mains, contre‑jour, cadre coupé au menton), la référence
> n'est pas nécessaire : c'est justement ce qui permet de couvrir 70 % du film sans risque de dérive.

---

## 3. Prompts plan par plan — VERSION A

### BLOC 1 · HOOK + SETUP

**01 · 1,60 s · KLING (text‑to‑video)**
```
Extreme macro of dust particles floating in a hard shaft of sunlight, deep black background,
particles drifting slowly and catching the light, shallow depth of field, cinematic backlight,
photorealistic, no people, no objects.
```
`CAM` fixe, très léger drift latéral · `MOTION` moyen

**02 · 1,80 s · KLING**
```
A woman seen from behind, shoulders and back of the head only, standing in a sunlit living room
in the morning, rubbing the back of her neck, wearing a grey tee, warm hazy light through a
window, dust visible in the air, shot on a phone, photorealistic.
```
`CAM` push in très lent · `MOTION` bas — *aucun visage : pas de risque de dérive*

**03 · 1,25 s · UGC** — clip TikTok, main sur une console poussiéreuse. À défaut : K‑I2V depuis une photo de meuble sombre.

**04 · 1,85 s · KLING**
```
A duffel bag drops onto the floor of a home entryway, a woman's silhouette stepping through the
open front door behind it, warm afternoon light from outside, hallway in soft shadow,
shot on a phone, photorealistic, no faces visible.
```
`CAM` fixe basse · `MOTION` moyen

**05 · 1,70 s · KLING** (ou K‑I2V depuis REF‑B)
```
A woman sitting on the edge of a guest bed in the morning, wrapped in a beige throw blanket,
framed from the chin down, shoulders slumped, flat cool morning light through a thin curtain,
unmade bed, shot on a phone, photorealistic.
```
`CAM` fixe · `MOTION` bas

**06 · 1,40 s · KLING**
```
Close-up of a woman's hand holding a tissue to her nose, pinching the bridge of her nose,
soft morning light, blurred bedroom background, shot on a phone, photorealistic.
```
`CAM` fixe · `MOTION` bas — *plan court : la main reste stable sous 1,5 s*

**07 · 1,37 s · UGC** 🔴 — doigt qui racle une étagère, pulpe grise tournée vers l'objectif. **Plan critique, aller le chercher sur TikTok.**

### BLOC 2 · LE DÉNI

**08 · 2,02 s · KLING**
```
A woman in a kitchen laughing and waving her hand dismissively while pouring coffee into a mug,
seen from the side, warm golden morning light, cosy lived-in kitchen, shot on a phone,
photorealistic, candid.
```
`CAM` léger pan droite · `MOTION` moyen

**09 · 1,31 s · UGC** (fallback KLING)
```
A medium-sized dog shaking its whole body on a living room rug, strong backlight from a window,
loose fur and dust flying and catching the light, slow motion, photorealistic.
```
`CAM` fixe · `MOTION` élevé

**10 · 1,30 s · KLING**
```
A pan sizzling on a gas stove, steam and smoke rising toward the range hood, warm kitchen light,
close-up, shallow depth of field, photorealistic.
```
`CAM` fixe · `MOTION` moyen

**11 · 1,24 s · KLING**
```
POV from inside a home looking through a window onto a busy road, cars passing by, late
afternoon light, slight reflection on the glass, shallow depth of field, photorealistic.
```
`CAM` fixe · `MOTION` moyen

**12 · 1,59 s · KLING**
```
A woman shrugging, then closing a window and sitting down on a sofa, seen from a low wide angle,
warm living room, late afternoon light, shot on a phone, photorealistic, face not in focus.
```
`CAM` fixe large · `MOTION` bas

### BLOC 3 · INTERRUPT + PREUVE

**13 · 1,87 s · K‑I2V ← REF‑A** ⚡
```
The woman slowly turns her head, eyes scanning the room, her expression shifting from casual to
concerned. Very subtle movement. Cooler light.
```
`CAM` **push in lent** · `MOTION` **bas** — *2 s max, c'est la limite avant dérive du visage*

**14 · 1,05 s · UGC** — chiffon qui essuie une surface noire laquée, **cadre verrouillé sur trépied**.
**15 · 1,04 s · UGC** — **même clip, même axe**, poussière revenue. Idéalement le même créateur : chercher un
clip qui contient déjà les deux états. Sinon : geler la fin du plan 14, composite poussière en AE.

**16 · 2,11 s · KLING**
```
A dark bedroom with closed curtains in the early morning, a woman waking up, placing a hand on
her chest, then getting up to open the window. Low contrast dim light, then a slice of daylight
entering. Shot on a phone, photorealistic, face not clearly visible.
```
`CAM` fixe · `MOTION` moyen

**17 · 1,37 s · KLING**
```
A hand pulls a linen curtain aside and a hard shaft of sunlight cuts into a dim room,
dust immediately visible in the beam, photorealistic, shot on a phone.
```
`CAM` fixe · `MOTION` moyen

**18 · 2,59 s · KLING** 🔑 **plan héros**
```
Thousands of dust particles swirling and drifting inside a hard shaft of sunlight crossing a
living room, slow motion, deep shadows around the beam, volumetric light, photorealistic,
cinematic, no people.
```
`CAM` push in très lent · `MOTION` moyen — *générer 5 s, garder les 2,6 premières. Le seul plan qui a le droit de respirer.*

**19 · 1,46 s · K‑I2V ← REF‑A**
```
The woman's face lit by a hard shaft of sunlight, her eyes slowly following floating dust
particles in the air. Minimal head movement.
```
`CAM` fixe · `MOTION` bas

### BLOC 4 · RÉVÉLATION

**20 · 1,16 s · UGC / capture écran** — fil de conversation à l'écran, filmé par‑dessus l'épaule.
Écrire le message soi‑même : `you need an air purifier — get the Coway one`. Luminosité d'écran baissée.

**21 · 1,92 s · K‑I2V ← composite produit** 🔑 **LA RÉVÉLATION**
`START FRAME` composite :
```
Place this exact air purifier, completely unchanged, on the oak floor beside a linen sofa in a
sunlit living room, seen from a low angle with a blurred houseplant in the foreground.
Keep the product's proportions, front ring, top control panel, button layout and the COWAY logo
exactly as in the reference image. Warm late-afternoon side light. Soft contact shadow.
Photorealistic, shot on a phone, 9:16 vertical.
```
`KLING` :
```
The foreground plant stays blurred while focus racks onto the air purifier. The product remains
completely static. Dust motes drift in the light behind it.
```
`CAM` **push in lent** · `MOTION` **bas** — *le produit ne bouge pas, seule la caméra bouge*

**22 · 2,63 s · K‑I2V ← composite produit (plan large)**
`START FRAME` : même prompt, `[POSITION]` = *in the corner of a wide living room shot*, angle à hauteur d'œil.
`KLING` :
```
Wide static living room shot. A woman walks out of frame on the left. The air purifier stays
perfectly still. Soft light shifting slightly.
```
`CAM` fixe · `MOTION` bas

### BLOC 5 · MÉCANISME

**23 · 1,97 s · AE** — éclaté 3 étages reconstruit depuis le visuel officiel :
anneau façade → **Pre‑Filter** (grille noire quadrillée) → **Deodorization Filter** (panneau noir plein) →
**True HEPA** (média blanc plissé) → turbine blanche. Particules arrivant de la gauche, piégées couche par couche.
`TX` `3-STAGE FILTRATION`

**24 · 1,93 s · K‑I2V** (fallback UGC)
`START FRAME` : macro d'un média HEPA blanc plissé, lumière rasante.
`KLING` :
```
Raking light slowly sweeps across the pleats of a white HEPA filter, revealing the texture.
Extreme macro, no movement of the object itself.
```
`CAM` pan latéral lent · `MOTION` bas

**25 · 2,45 s · AE** — sur une plaque produit floutée : icônes `DUST · POLLEN · SMOKE · ALLERGENS`,
puis `99.999%` et `0.01 MICRONS` en compteur. *Aucun autre chiffre : voir `PRODUCT.md`.*

**26 · 2,22 s · K‑I2V ← composite produit**
`START FRAME` : `[POSITION]` = *in an open-plan living room, kitchen visible in the background*.
`KLING` :
```
Thin cooking smoke drifts slowly across the room from the kitchen toward the air purifier.
The product stays completely static.
```
`CAM` fixe · `MOTION` bas

**27 · 2,73 s · K‑I2V + AE**
`START FRAME` : gros plan serré du **bandeau de commandes** depuis la photo produit (boutons + LED qualité d'air).
`KLING` :
```
Extreme close-up of the control panel. Nothing moves except a faint shift of light across the
surface. Static camera.
```
`CAM` très léger push · `MOTION` **très bas**
`AE` : changement de couleur de la LED + overlay indice AQI qui monte puis redescend + `AUTO MODE`.
> ⚠️ **Le grand anneau frontal ne s'allume pas.** Ne jamais l'animer en couleur.

### BLOC 6 · INTÉGRATION + PAYOFF

**28 · 2,63 s · K‑I2V ← composite produit**
`START FRAME` : `[POSITION]` = *in a dark bedroom at night, only its own soft indicator glow lighting the floor*.
`KLING` :
```
A dark bedroom at night. Only the purifier's faint glow. A sleeping figure barely visible under
the covers, breathing slowly. Almost no movement.
```
`CAM` fixe · `MOTION` **très bas** — *le mix descend au quasi‑silence, c'est le son qui porte le plan*

**29 · 1,14 s · K‑I2V** — café du matin, appareil au second plan, flou.
**30 · 1,15 s · K‑I2V** — chien endormi sur le canapé, appareil en bord de cadre.
**31 · 1,17 s · K‑I2V** — quelqu'un traverse le cadre, appareil fixe au premier plan.
`KLING` (les trois) : `Everyday domestic moment, natural movement, the air purifier stays completely static in the frame.`
`CAM` fixe · `MOTION` bas · **1,15 s chacun** — *l'appareil est toujours là, jamais le sujet*

**32 · 1,18 s · UGC** 🔴 — mains qui déclipsent la façade avant d'un purificateur.
**33 · 1,24 s · UGC** 🔴🔑 — **pré‑filtre encrassé, gris de poussière et de poils. Le meilleur plan du film.**
> C'est le seul plan sur lequel il faut accepter de chercher longtemps. Viser un **pré‑filtre gris quadrillé**,
> pas un filtre cylindrique d'une autre marque. Si vraiment introuvable : macro générique de filtre encrassé
> (sans appareil dans le cadre) en K‑I2V — mais c'est un repli, pas un équivalent.

### BLOC 7 · CTA

**34 · 2,16 s · K‑I2V ← composite produit**
`START FRAME` : `[POSITION]` = *centred in a warm, tidy living room, late afternoon golden light*.
`KLING` : `The room is calm and still. Soft warm light. The product stays perfectly static.`
`CAM` **push in lent** · `MOTION` très bas

**35 · 1,80 s · K‑I2V**
```
A woman sits down on a linen sofa and exhales, relaxed, the air purifier visible in the frame.
Warm golden light. Calm.
```
`CAM` fixe · `MOTION` bas

**36 · 2,07 s · AE** — end card : produit détouré sur fond clair, `Coway Airmega`,
`4.6★ · 29,000+ reviews`, flèche animée vers le bas, `SHOP BELOW`.

---

## 4. Prompts — VERSION B (hook 2)

**B01 · 1,55 s · UGC** — doigt qui racle l'étagère, pulpe grise. *(même source que le plan 07, autre prise/cadrage)*

**B02 · 1,55 s · KLING**
```
Dust particles swirling densely in a shaft of hard sunlight, faster drift, higher contrast,
deep black background, cinematic, photorealistic.
```
`CAM` push in · `MOTION` élevé

**B03 · 0,15 s · K‑I2V ← composite produit** ⚡ *4 frames*
`START FRAME` : produit **en silhouette à contre‑jour, hors focus**, contre une fenêtre surexposée.
`KLING` : `Backlit silhouette, out of focus, barely readable shape. No movement.`
> **Non identifiable.** Le brief interdit la révélation dans le hook — si on reconnaît l'appareil, le plan est raté.

**B04 · 1,35 s · UGC** — macro extrême du filtre encrassé, cadre si serré que l'appareil n'est pas reconnaissable.

**B05 · 1,62 s · UGC** — mains qui retournent le filtre dans la lumière, la poussière se détache.
`TX` `wait for it`

→ raccord sur le plan **05** à 6,22 s.

---

## 5. Ordre de production conseillé

1. **REF‑A / REF‑B** — les deux personnages. Rien ne se génère avant.
2. **Détourage produit** (2 PNG) puis **les 11 composites d'un coup**, même session, même PNG source.
   Contrôle logo/bandeau sur chacun avant de continuer.
3. **Chasse TikTok** en parallèle — commencer par le plan 33, c'est lui qui conditionne le montage.
4. **Générations Kling** dans l'ordre du conducteur, 2‑3 variantes par plan.
5. **Assemblage V1 son coupé** sur la VO, avant tout sound design.
6. **AE** (4 graphismes) une fois le montage verrouillé.
7. Sound design → captions → version B → exports.
