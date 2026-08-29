# KLING — répartition IA / réel et méthode

Décision actée : montage hybride, Kling sur une partie des plans, B‑roll réel pour le reste.
Rappel factuel : le brief PDF interdit les clips IA. Ce document part du principe que ce point a été tranché et
assumé. Il traite uniquement de **comment le faire bien**.

---

## 1. Les trois règles qui décident du split

### Règle 1 — le produit ne passe jamais en génération libre
Kling déforme systématiquement les objets de marque : logo `COWAY` illisible, bandeau de commandes réinventé,
proportions de l'anneau qui dérivent, nombre de boutons variable d'un plan à l'autre. Un produit qui change de
forme entre deux plans tue la pub.

→ **Tout plan montrant l'Airmega part d'une photo réelle en start frame**, avec une animation minimale (mouvement
de caméra uniquement). Jamais de text‑to‑video pour le produit.

### Règle 2 — la continuité des visages est le vrai piège
L'histoire a deux personnages récurrents (la narratrice, la sœur) sur ~12 plans. Kling ne conserve pas un visage
d'une génération à l'autre. Trois parades, à combiner :

1. **Cadrages sans visage** — mains, dos, nuque, silhouette à contre‑jour, cadre coupé au menton, over‑shoulder.
   C'est en plus le langage UGC : ça sert le style autant que la contrainte. **À privilégier sur 70 % des plans.**
2. **Start frame unique par personnage** — une image de référence de chaque personnage, réutilisée comme start
   frame de tous ses plans, avec le décor changé dans le prompt.
3. **Plans courts** — au‑delà de 4 s sur un visage, la dérive devient visible. Nos plans font 1,5 à 3 s : on reste
   dans la zone sûre à condition de générer 5 s et de ne garder que le premier tiers.

### Règle 3 — Kling est bon sur l'atmosphère, mauvais sur le geste précis
| Kling excelle | Kling échoue |
|---|---|
| poussière / particules dans un rayon de lumière | doigt qui racle une étagère (main + micro‑geste) |
| fumée, vapeur, rideau qui bouge | écran de téléphone avec du texte lisible |
| lumière qui traverse une pièce, ambiance | mains qui manipulent un filtre |
| plans larges de vie quotidienne | tout raccord de continuité entre deux plans |
| push‑in lent, mouvement de caméra doux | action rapide et précise |

---

## 2. Répartition plan par plan

`KLING` = génération · `KLING‑I2V` = image‑to‑video depuis une image réelle · `RÉEL` = tournage ou stock · `AE` = graphisme

| Ligne VO | Plan | Source | Pourquoi |
|---|---|---|---|
| 1 — hook | macro poussière dans un rayon | **KLING** | atmosphère pure, zéro détail à casser |
| 1 | femme au réveil, salon, dos/nuque | **KLING** | sans visage net → pas de problème de continuité |
| 1 | sac de voyage posé près de la porte | **KLING** | objet simple, plan court |
| 2 | sœur assise au bord du lit, plaid, congestionnée | **KLING** | 2 s, cadre au menton |
| 2 | doigt qui racle une étagère → doigt gris | **RÉEL** | geste précis + main : à filmer au téléphone, 3 min |
| 3 | rire, café, geste qui balaie | **KLING** | plan large, sans visage net |
| 4 | chien qui s'ébroue en contre‑jour | **KLING** ou stock | Kling gère bien les poils en contre‑jour |
| 4 | poêle qui grésille, fumée | **KLING** | fumée = point fort de Kling |
| 4 | POV fenêtre, voitures qui passent | **KLING** | plan simple |
| 5 | haussement d'épaules, fenêtre qu'on ferme | **KLING** | |
| 6 — **interrupt** | push‑in lent sur le visage | **KLING‑I2V** | start frame = image de référence du personnage, 2 s max |
| 7 | chiffon qui essuie une surface noire | **RÉEL** | geste + raccord exact avec le plan suivant |
| 7 | même cadre, poussière revenue | **RÉEL** | **doit être le même axe** — impossible en génération |
| 8 | chambre sombre, réveil, fenêtre ouverte | **KLING** | |
| 9 | rideau tiré → rayon qui traverse | **KLING** | plan le plus favorable à Kling de tout le film |
| 9 | macro particules qui tourbillonnent | **KLING** | |
| 10 | téléphone en main, conversation à l'écran | **RÉEL** | texte lisible : Kling produit du charabia |
| 10 — **révélation 31,08 s** | l'Airmega entre dans le cadre | **KLING‑I2V** | start frame = photo produit Amazon, mouvement caméra seul |
| 11 | vue éclatée 3 étages de filtration | **AE** | à partir du visuel officiel |
| 11 | macro média filtrant | **RÉEL** / asset | |
| 12 | LED qualité d'air, fumée qui dérive | **KLING‑I2V** + **AE** | base photo réelle, LED animée en AE |
| 12 | overlay UI qualité d'air | **AE** | |
| 13 | chambre de nuit, lueur de l'appareil | **KLING‑I2V** | start frame produit, très peu de mouvement |
| 14 | 3 plans de vie quotidienne, appareil au fond | **KLING‑I2V** | appareil composité si besoin |
| 15 — **payoff** | mains qui sortent le pré‑filtre encrassé | **RÉEL** | mains + produit + saleté : zone rouge absolue |
| 16 | beauty shot produit | **KLING‑I2V** | photo produit + push‑in lent |
| 16 | end card | **AE** | |

**Bilan : ~17 générations Kling, 6 plans réels, 4 graphismes.** Les 6 plans réels sont tous filmables au téléphone
en une demi‑journée, sauf le filtre encrassé qui exige l'appareil.

> Le plan réel non négociable, c'est **le filtre sale**. C'est le meilleur moment de la pub, et c'est exactement le
> plan qu'une génération trahit. Sans accès à l'appareil, se rabattre sur une des 20 vidéos de la fiche Amazon.

---

## 3. Contraintes techniques Kling → 4:5

Kling ne sort pas en 4:5. **Générer en 9:16, recadrer en 4:5** : on garde toute la largeur (1080) et on rogne en
hauteur (1920 → 1350). Aucune perte de résolution horizontale.

Conséquence directe sur les start frames : **composer en 9:16 avec l'action dans la bande centrale 4:5.**
Ce qui est dans le tiers haut et le tiers bas de l'image sera coupé. Marquer la zone utile sur chaque start frame
avant génération.

Autres réglages :
- Générer en **5 s** et ne garder que **1,5 à 3 s** — la dérive s'installe dans la seconde moitié du clip.
- **Motion / dynamisme bas** sur tous les plans produit ; moyen sur l'atmosphère ; jamais au maximum.
- Utiliser le **contrôle caméra** (push in / pan / tilt) plutôt que de décrire le mouvement dans le prompt : c'est
  plus stable.
- Générer **2 à 3 variantes par plan**. Taux de rebut réaliste sur ce type de sujet : 1 clip sur 3.
- Cohérence colorimétrique : les rendus Kling arrivent plus saturés et plus contrastés que du réel. Prévoir une
  **LUT d'harmonisation** appliquée aux seuls plans IA, plus un match manuel sur les raccords IA → réel.

---

## 4. Les raccords IA → réel, le point qui fait ou casse le montage

Trois endroits où un plan Kling touche un plan réel :

1. plan 2 (sœur, KLING) → doigt sur l'étagère (RÉEL)
2. plan 9 (particules, KLING) → téléphone (RÉEL) → révélation (KLING‑I2V)
3. plan 14 (vie quotidienne, KLING‑I2V) → filtre sale (RÉEL)

À chacun de ces raccords : **changer d'échelle de plan** (large → macro) et poser un SFX de transition. Un
changement d'échelle franc masque une différence de texture ; un raccord dans le même axe l'expose.

---

## 5. Prochaine étape

Une fois cette répartition validée : production du **jeu de start frames** (17 images, composées en 9:16 avec zone
utile 4:5 marquée) puis des **prompts d'animation Kling** correspondants, plan par plan, avec durée cible et
réglage caméra.
