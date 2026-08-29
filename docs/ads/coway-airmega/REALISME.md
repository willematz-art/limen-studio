# RÉALISME — pourquoi une image sent l'IA, et quoi faire à la source

Document socle. Tout prompt de start frame en découle.

> **Le contresens à éviter d'emblée :** on ne rend pas une image humaine en la salissant. Ajouter du grain, des
> boutons, de la crasse et du désordre par‑dessus une image qui reste fausse ne fait que produire une image fausse
> et sale. Le réalisme ne s'ajoute pas en post : il se joue sur **l'optique, la lumière, le comportement humain et
> l'entropie d'usage**. Les deux références personnages fonctionnent parce que ces quatre choses sont justes,
> pas parce qu'elles ont des imperfections.

---

## Les 8 tells, et le correctif de chacun

### 1. La lumière est trop bien répartie
Un modèle éclaire tout joliment : il remplit les ombres, équilibre les sources, corrige les dominantes. Un
intérieur réel, photographié au téléphone, fait l'inverse : **une source domine tout, la dynamique explose, la
fenêtre part au blanc pur, les ombres restent bouchées et la dominante n'est pas corrigée.**

→ Dans chaque prompt, nommer trois choses : **la source dominante**, **ce qui est cramé**, **ce qui est bouché**.
```
exposed for her face, so the window behind her clips to pure white with no detail;
the corner on the left falls to near-black and stays there
```
→ Nommer aussi la **dominante non corrigée** : rebond vert du jardin, rebond orange du parquet, dominante
magenta d'une ampoule. Un vrai téléphone ne les corrige jamais entièrement.

### 2. L'optique est celle d'un appareil photo de cinéma, pas d'un téléphone
Le flou d'arrière‑plan crémeux est **le tell numéro un**. Un téléphone a un petit capteur et un grand‑angle : la
profondeur de champ est **profonde**, l'arrière‑plan reste largement lisible, et il y a une légère distorsion sur
les bords.

→ Bloc caméra fixe, dans tous les prompts :
```
shot on an iPhone, 26mm main camera, deep depth of field with only mild background softness,
slight barrel distortion toward the edges, handheld with a barely perceptible tilt,
straight out of camera: no colour grading, no retouching, no added sharpening,
mild luminance noise in the shadows, highlights that clip rather than roll off gently,
faint chromatic aberration on high-contrast edges
```

### 3. Le cadre est composé
Le modèle centre, équilibre, respecte les tiers. Une vraie photo de téléphone a **le sujet décentré, une amorce
qui dépasse d'un bord, trop ou pas assez d'air au‑dessus de la tête, et un léger dévers.**

→ Décrire explicitement le défaut de cadrage : *« off-centre, cut by the right edge of frame, too much
headroom »*. C'est contre‑intuitif à écrire et c'est ce qui fait le plus de travail.

### 4. Les gens posent au lieu d'agir
Un modèle génère une **pose**. Une photo réelle attrape un **moment intermédiaire** : mi‑geste, mi‑mot,
mi‑clignement, le poids sur une hanche, le regard à côté de l'objectif, une main qui fait quelque chose d'utile
et non de décoratif.

→ Écrire un **verbe en cours**, jamais un état. Pas *« elle est debout dans le salon »* mais *« elle lève le bras
pour se masser la nuque, le poids sur la jambe gauche, le regard vers la fenêtre et non vers l'objectif »*.
C'est le deuxième tell le plus important après la lumière.

### 5. Le monde est rangé, ou sali — jamais *usé*
La correction n'est pas la saleté, c'est **l'entropie d'usage** : un câble qui ne suit pas le mur, un cadre
légèrement de travers, une chaise repoussée en biais, du courrier posé en pile pas nette, un plaid tombé à
moitié du canapé, un torchon pas plié. Des objets **dans l'état où quelqu'un les a laissés**, pas disposés.

→ Nommer **un ou deux objets précis dans un état précis** par image. Un seul suffit à changer la lecture.
Ne jamais écrire « messy » ou « dirty » : écrire *ce qui* est déplacé et *comment*.

### 6. Tout est neuf et brillant
Le modèle vernit : le tissu accroche des reflets, le bois luit, la peinture est parfaite. Le réel est **mat**.

→ `matte surfaces stay matte, no specular highlights on fabric, worn paint on the door frame,
fabric wrinkles that follow how it was last folded or sat on`

### 7. La peau est une surface, pas un organe
Ce n'est pas une question d'imperfections ajoutées, c'est une question de **comportement de la peau** :
rougeur au nez, aux oreilles, aux pommettes et aux articulations ; sébum uniquement sur la zone T ; pores plus
larges sur les ailes du nez ; cheveux plus fins à la lisière du front ; **différence de teinte entre le visage et
le cou**. Les deux références le font correctement — c'est pour ça qu'elles tiennent.

→ `natural skin translucency, redness at the nose, ears and cheeks, slight oil only on the
T-zone, larger pores on the nose, fine baby hairs at the hairline, the face slightly warmer
in tone than the neck`

### 8. La colorimétrie est étalonnée
Une image générée arrive déjà « gradée » : saturée, contrastée, teal & orange. Une photo de téléphone brute est
**plate, parfois avec une dominante, avec des hautes lumières qui cassent.**

→ `unretouched, flat contrast, slightly green cast from the window, no cinematic grading`

---

## Le cas particulier : la poussière

Le plan 18 est le plan héros et c'est **celui que l'IA rate le plus systématiquement**. Un modèle produit des
sphères dorées lumineuses en suspension. La vraie poussière domestique dans un rayon, c'est :

- des **points minuscules**, à la limite de la résolution, pas des billes ;
- **peu nombreux** — quelques dizaines dans le cadre, pas un nuage ;
- **majoritairement flous**, parce qu'ils sont hors du plan de netteté ;
- **irréguliers** en taille et en trajectoire ;
- visibles **uniquement là où le faisceau traverse une zone sombre** — dès que le fond s'éclaircit, ils disparaissent.

→ À écrire tel quel, et à interdire dans le negative : `glowing particles, floating orbs, bokeh balls, sparkles,
magic dust, god rays`.

---

## Les blocs fixes

À coller dans **chaque** prompt de start frame. Notés `[CAM]`, `[REAL]`, `[SKIN]`, `[NEG]` dans `STARTFRAMES.md`.

**`[CAM]`**
```
Shot on an iPhone, 26mm main camera, deep depth of field with only mild background softness,
slight barrel distortion toward the edges, handheld with a barely perceptible tilt.
Straight out of camera: no colour grading, no retouching, no added sharpening. Mild luminance
noise in the shadows, highlights that clip rather than roll off, faint chromatic aberration on
high-contrast edges. Vertical 9:16.
```

**`[REAL]`**
```
A real, unstaged home. Objects sit in the state a person last left them in, not arranged.
Nothing centred, nothing symmetrical. Matte surfaces stay matte, no specular highlights on
fabric. Fabric wrinkles follow how it was last folded or sat on. No decorative styling,
no props placed for the camera.
```

**`[SKIN]`** — sur tout plan avec un visage ou des mains
```
Natural skin translucency, redness at the nose, ears and cheeks, slight oil only on the T-zone,
larger pores on the nose, fine baby hairs at the hairline, the face slightly warmer in tone than
the neck, visible texture at 100%.
```

**`[NEG]`**
```
ai look, cgi, 3d render, illustration, digital art, airbrushed, retouched, beauty filter,
flawless skin, symmetrical composition, perfectly centred subject, studio lighting, softbox,
rim light, cinematic colour grading, teal and orange, creamy bokeh, shallow depth of field
portrait, glossy surfaces, wet look, staged interior, showroom, catalogue photo, stock photo,
magazine, hdr, oversaturated, glowing particles, floating orbs, bokeh balls, sparkles,
god rays, lens flare, vignette, watermark, text, extra fingers, deformed hands
```

---

## Conséquence de méthode : plus de text‑to‑video

Le text‑to‑video ne laisse aucune prise sur ces huit points : on subit la lumière, l'optique et le cadre que le
modèle choisit — c'est‑à‑dire les défauts par défaut.

**Tous les plans passent en image‑to‑video**, y compris ceux prévus en génération libre dans `PRODUCTION.md`.
Le contrôle du réalisme se fait **sur l'image fixe**, où on peut regarder, juger et refaire, puis Kling n'a plus
qu'à animer. C'est plus lent d'une étape et c'est la seule façon de tenir le niveau demandé.

→ **28 start frames** à produire (36 plans − 9 rushes UGC − 4 graphismes + 5 plans du hook 2).

---

## Le test de validation

Pour chaque start frame, dans l'ordre — la première réponse négative arrête l'examen et on refait :

1. **Où est la lumière ?** Une source dominante identifiable, quelque chose de cramé, quelque chose de bouché ?
2. **Le fond est‑il lisible ?** S'il est crémeux et flou, c'est raté.
3. **Le sujet est‑il en train de faire quelque chose ?** Ou est‑il en train de poser ?
4. **Le cadre a‑t‑il un défaut ?** S'il est parfait, c'est raté.
5. **Qu'est‑ce qui traîne ?** Un objet, un seul, dans un état non rangé.
6. **La peau tient‑elle à 100 % ?** Pores, rougeurs, différence visage/cou.
7. **Est‑ce que je le croirais si je le voyais dans mon fil ?** — la seule qui compte vraiment.
