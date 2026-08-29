# PRODUCTION — conducteur 36 plans

Contraintes actées :
- **Script respecté mot pour mot.** Aucune coupe, aucune reformulation. 2 hooks + body.
- **Pas d'appareil physique, pas d'asset marque.** Tous les plans produit sont générés à partir des photos
  de la fiche Amazon utilisées en start frame (méthode dans `PROMPTS.md`).
- **B‑roll réel = TikTok / UGC social.** Voir §3.
- Durée : **61,47 s** (version A) · **61,19 s** (version B).

Sources : `KLING` = text‑to‑video · `K‑I2V` = image‑to‑video depuis un start frame · `UGC` = clip TikTok/social
· `AE` = graphisme After Effects.

---

## 1. VERSION A — Hook 1 (61,47 s)

### BLOC 1 · HOOK + SETUP — 0,00 → 10,97
> *« I didn't realize how bad the air in my house had gotten until my sister stayed with me for the weekend. The first morning, she woke up congested and asked me if I always had this much dust in the house. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 01 | 0,00 → 1,60 | 1,60 | Macro : poussière en suspension dans un rayon dur, fond noir, dérive lente. Stop‑scroll, aucun texte. | KLING |
| 02 | 1,60 → 3,40 | 1,80 | Femme ~38 ans de dos/nuque, salon au réveil, lumière du matin voilée, elle se masse la nuque. | KLING |
| 03 | 3,40 → 4,65 | 1,25 | Main qui passe sur une console sombre, traînée nette dans la poussière. | UGC |
| 04 | 4,65 → 6,50 | 1,85 | Entrée : sac de voyage qui touche le sol, silhouette de la sœur dans l'embrasure. | KLING |
| 05 | 6,50 → 8,20 | 1,70 | Chambre d'amis, matin. Femme assise au bord du lit, plaid, cadre coupé au menton. | KLING |
| 06 | 8,20 → 9,60 | 1,40 | Gros plan : mouchoir, main qui pince l'arête du nez. | KLING |
| 07 | 9,60 → 10,97 | 1,37 | **Doigt qui racle une étagère → pulpe grise tournée vers l'objectif.** | UGC |

### BLOC 2 · LE DÉNI — 10,97 → 18,43
> *« I laughed it off at first. I have a dog, I cook almost every day, and I live near a busy road. I just figured that was normal. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 08 | 10,97 → 12,99 | 2,02 | Elle balaie de la main en riant, se sert un café. Cuisine, ton chaud. | KLING |
| 09 | 12,99 → 14,30 | 1,31 | Chien qui s'ébroue sur le tapis, contre‑jour, poils en suspension. | UGC / KLING |
| 10 | 14,30 → 15,60 | 1,30 | Poêle qui grésille, fumée qui monte vers la hotte. | KLING |
| 11 | 15,60 → 16,84 | 1,24 | POV fenêtre, voitures qui passent, fin de journée. | KLING |
| 12 | 16,84 → 18,43 | 1,59 | Haussement d'épaules, elle ferme la fenêtre et s'assoit. Léger temps mort. | KLING |

> Plans 09‑10‑11 : **1,3 s chacun, montés au rythme de l'énumération**, whip‑pan ou match‑cut sur un mouvement.
> Tampons `DOG` / `COOKING` / `TRAFFIC` sur le premier frame de chaque cut.

### BLOC 3 · INTERRUPT + PREUVE — 18,43 → 29,92
> *« But then I started noticing it. Dust coming back a day after I cleaned. My bedroom feeling stuffy in the morning. And every time sunlight came through the window, I could literally see particles floating through the room. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 13 | 18,43 → 20,30 | 1,87 | ⚡ **INTERRUPT.** Push‑in lent sur son visage, regard qui balaie. Musique coupée 0,4 s, étalonnage qui refroidit. | K‑I2V |
| 14 | 20,30 → 21,35 | 1,05 | Chiffon qui essuie une surface noire laquée. **Cadre verrouillé.** | UGC |
| 15 | 21,35 → 22,39 | 1,04 | **Même cadre, même axe**, poussière revenue. Tampon `1 DAY LATER`. | UGC (même source) |
| 16 | 22,39 → 24,50 | 2,11 | Chambre sombre, rideaux tirés, elle se réveille, main sur la poitrine, ouvre la fenêtre. | KLING |
| 17 | 24,50 → 25,87 | 1,37 | Main qui tire le rideau, un rayon dur entre dans la pièce. | KLING |
| 18 | 25,87 → 28,46 | 2,59 | 🔑 **Plan héros.** Particules qui tourbillonnent dans le rayon, ralenti, large puis léger push. **Seul plan qui respire.** | KLING |
| 19 | 28,46 → 29,92 | 1,46 | Son visage éclairé par le rayon, regard qui suit les particules. | K‑I2V |

### BLOC 4 · RÉVÉLATION PRODUIT — 29,92 → 35,63
> *« So, I asked my doctor friend about it and she recommended this purifier from Coway. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 20 | 29,92 → 31,08 | 1,16 | Téléphone en main, fil de conversation à l'écran. Texte lisible. | UGC / capture écran |
| 21 | **31,08** → 33,00 | 1,92 | 🔑 **LA RÉVÉLATION.** Airmega dans le salon, contre‑plongée basse, bascule de netteté depuis un premier plan flou. | K‑I2V |
| 22 | 33,00 → 35,63 | 2,63 | Plan large du salon, l'appareil en place, elle s'éloigne dans le cadre. | K‑I2V |

> La coupe à **31,08 s** tombe sur une pause réelle de 0,73 s. C'est le point de révélation, il est offert par la VO.

### BLOC 5 · MÉCANISME — 35,63 → 46,93
> *« It uses a true HEPA filtration system to capture things like dust, pollen, smoke, and allergens that you normally can't even see. It monitors the air and changes the fan speed automatically depending on what it detects. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 23 | 35,63 → 37,60 | 1,97 | Vue éclatée **3 étages** : pre‑filter → deodorization → True HEPA → turbine. Particules piégées couche par couche. | AE |
| 24 | 37,60 → 39,53 | 1,93 | Macro du média plissé blanc, lumière rasante qui balaie. | K‑I2V / UGC |
| 25 | 39,53 → 41,98 | 2,45 | Rangée d'icônes `DUST · POLLEN · SMOKE · ALLERGENS` + `99.999%` / `0.01 microns` sur plaque produit floutée. | AE |
| 26 | 41,98 → 44,20 | 2,22 | Fumée de cuisson qui dérive dans le salon en direction de l'appareil. | K‑I2V |
| 27 | 44,20 → 46,93 | 2,73 | Gros plan bandeau de commandes, **LED qualité d'air** qui change, ventilation qui monte + overlay indice AQI. | K‑I2V + AE |

### BLOC 6 · INTÉGRATION + PAYOFF — 46,93 → 55,44
> *« And it's quiet enough that I keep it running while I sleep. Now it's one of those things in my house I barely think about. Until I see what the filter has collected. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 28 | 46,93 → 49,56 | 2,63 | Chambre de nuit, seule la lueur de l'appareil, silhouette endormie. **Le mix descend au quasi‑silence.** | K‑I2V |
| 29 | 49,56 → 50,70 | 1,14 | Café du matin, appareil au second plan, jamais sujet. | K‑I2V |
| 30 | 50,70 → 51,85 | 1,15 | Chien endormi sur le canapé, appareil en bord de cadre. | K‑I2V |
| 31 | 51,85 → 53,02 | 1,17 | Quelqu'un traverse le cadre, appareil fixe au premier plan. | K‑I2V |
| 32 | 53,02 → 54,20 | 1,18 | Mains qui déclipsent la façade avant. | UGC |
| 33 | 54,20 → 55,44 | 1,24 | 🔑 **PAYOFF.** Pré‑filtre sorti, gris de poussière et de poils. Gros plan serré. **Musique coupée.** | UGC |

> Plans 29‑30‑31 : trois cuts d'environ 1,15 s. L'appareil est toujours dans le cadre et **jamais** le sujet —
> c'est ce qui traduit visuellement *« I barely think about »*.

### BLOC 7 · CTA — 55,44 → 61,47
> *« So, if you've been thinking about getting an air purifier, you can check out the Coway Airmega below. »*

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| 34 | 55,44 → 57,60 | 2,16 | Beauty shot de l'appareil dans le salon, push‑in lent, lumière chaude revenue. | K‑I2V |
| 35 | 57,60 → 59,40 | 1,80 | Elle s'assoit sur le canapé, calme, appareil dans le cadre. Étalonnage chaud. | K‑I2V |
| 36 | 59,40 → 61,47 | 2,07 | End card : produit détouré, `Coway Airmega`, `4.6★ · 29,000+ reviews`, flèche animée, `SHOP BELOW`. | AE |

---

## 2. VERSION B — Hook 2

Le hook 2 (`hooc2.mp3`, 6,22 s) **remplace** le plan 01→04 de la version A. Le body démarre ensuite à sa deuxième
phrase : couper `body_h.mp3` à **6,50 s** et le poser à 6,22 s.
→ tous les plans 05 à 36 décalent de **−0,28 s**. Total : **61,19 s**.

> *« If you think your house is dusty, then you need to see what this device can actually pull out of the air. »*
> Consigne du brief : **glimpse seulement, aucune révélation complète du produit dans le hook.**

| # | in → out | dur | plan | source |
|---|---|---|---|---|
| B01 | 0,00 → 1,55 | 1,55 | Doigt qui racle une étagère → pulpe grise. On attaque sur la preuve, pas sur un visage. | UGC |
| B02 | 1,55 → 3,10 | 1,55 | Macro poussière dans un rayon, dérive rapide, montée de tension. | KLING |
| B03 | 3,10 → 3,25 | **0,15** | ⚡ 4 frames : silhouette de l'appareil à contre‑jour, hors focus. **Non identifiable.** | K‑I2V |
| B04 | 3,25 → 4,60 | 1,35 | Coupe franche : macro extrême du filtre encrassé, cadre si serré que l'appareil n'est pas reconnaissable. | UGC |
| B05 | 4,60 → 6,22 | 1,62 | Gants qui retournent le filtre dans la lumière, la poussière se détache. `TX: wait for it` | UGC |

Puis raccord sur le plan **05** de la version A (chambre d'amis) à 6,22 s.

---

## 3. SOURCING TIKTOK — plan de collecte

### Ce qu'on cherche, par priorité

| Priorité | Plan | Requêtes |
|---|---|---|
| 🔴 **1** | Filtre encrassé (33, B04, B05) | `dirty air purifier filter`, `air purifier filter after 3 months`, `coway filter change`, `hepa filter dirty`, `air purifier filter shocked`, `changement filtre purificateur` |
| 🔴 **1** | Façade qu'on déclipse (32) | `coway airmega filter replacement`, `air purifier opening filter` |
| 🟠 2 | Doigt sur étagère (07, 03, B01) | `dust finger test`, `dusty house`, `dust on shelf`, `how dusty is my house` |
| 🟠 2 | Chiffon + poussière revenue (14/15) | `dust comes back`, `cleaning dust timelapse`, `dusting table` |
| 🟡 3 | Chien qui s'ébroue (09) | `dog shaking fur backlit`, `pet dander sunlight` |
| 🟡 3 | Média filtrant macro (24) | `hepa filter close up`, `filter pleats macro` |
| 🟢 4 | Écran de téléphone (20) | à recréer soi‑même en capture d'écran — plus rapide et plus propre |

Le plan 33 est **le meilleur moment de la pub**. C'est le seul où il faut accepter de passer une heure à chercher
plutôt que de se rabattre sur un plan moyen. Le contenu « regardez mon filtre après 3 mois » est abondant sur
TikTok : viser un clip **où le filtre ressemble à un pré‑filtre gris quadrillé**, pas à un filtre cylindrique
d'une autre marque.

### Critères de sélection

- ✅ 1080×1920, net, lumière naturelle
- ✅ Sans texte incrusté, sans musique reconnaissable (on remplace le son de toute façon)
- ✅ Sans visage identifiable au premier plan
- ✅ Sans logo d'une **marque concurrente** visible sur l'appareil
- ❌ Rejeter tout clip avec filigrane TikTok non supprimable, ratio non 9:16, ou compression visible

### Récupération

Téléchargement sans filigrane (ssstik / snaptik / `yt-dlp`). TikTok est déjà en 9:16 : **même chaîne de recadrage
que les rendus Kling**, 9:16 → 4:5, aucune perte de largeur.

> ⚠️ Un clip TikTok appartient à son auteur. Sur un test d'embauche non diffusé c'est un usage courant, mais à
> mentionner dans le message d'envoi. Pour une diffusion réelle : autorisation écrite ou rachat, sans exception.

### Harmonisation

Les rushes TikTok arrivent en sRGB sur‑contrasté et sur‑netteté, les rendus Kling sur‑saturés. Prévoir :
1. une réduction de netteté sur les clips TikTok (le sharpening d'encodage TikTok saute à l'œil sur un montage) ;
2. une LUT commune appliquée en fin de chaîne sur **tous** les plans, IA et UGC confondus ;
3. un grain léger uniforme (~2 %) — c'est le liant le plus efficace entre sources hétérogènes.

---

## 4. Bilan de production

| Type | Nombre | Détail |
|---|---|---|
| **KLING** (text‑to‑video) | 12 | atmosphère, lifestyle sans produit |
| **K‑I2V** (image‑to‑video) | 14 | dont **11 plans produit** depuis start frame composite |
| **UGC TikTok** | 9 | dont 3 critiques : filtre encrassé, façade, doigt/étagère |
| **AE** | 4 | éclaté HEPA, icônes + claims, overlay AQI, end card |

À prévoir : **~40 générations Kling** pour 26 plans retenus (taux de rebut ≈ 1 sur 3), et **~20 start frames**
(11 produit + 2 références personnages + 7 scènes).

Prompts start frames et prompts d'animation : `PROMPTS.md`.
