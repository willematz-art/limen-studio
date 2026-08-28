# PWT — prompts pour recréer les statiques (ChatGPT / Gemini)

Prompts prêts à coller pour reproduire les 5 statiques du dossier
`PWT_dossier_complet` : **Ad 1 « the search »**, **Ad 2 « nobody stops at one. »**
et les **3 cartons vidéo** (`card_a`, `card_b`, `card_end`).

---

## Avant de coller quoi que ce soit — le point qui décide de tout

Les statiques du dossier ne sont **pas des images générées**. Ce sont des pages
HTML/CSS composées au pixel puis rendues en PNG 1080×1920. Le seul élément
importé est **une photographie approuvée par slot**, et le brief client interdit
nommément les personnes, produits et visuels publicitaires générés par IA.

Donc, deux usages très différents :

| Ce que tu veux | Famille de prompts | Livrable ? |
|---|---|---|
| Recréer les maquettes exactement | **A — prompts code** | ✅ oui, c'est la vraie méthode |
| Combler les 2 slots photo | **B — prompts image** | ⚠️ comp / recherche visuelle uniquement |
| Une image d'ad complète en un coup | **C — prompt one-shot** | ⚠️ moodboard, jamais un fichier livré |

Pour la livraison réelle, les slots se remplissent avec la photo de marque
(Drive client) ou une prise de vue perso — `research/shot-list.md` fait ça en
un après-midi au téléphone. Les prompts B et C servent à **voir** avant de
shooter, pas à remplacer le shoot.

---

# A · Prompts code — la méthode qui produit vraiment les statiques

Ces prompts marchent aussi bien sur ChatGPT que sur Gemini. Demande le HTML,
ouvre-le dans un navigateur, screenshot en 1080×1920 (ou passe-le au
`render.mjs` du dossier).

## A1 · Le prompt maître (design system + les 5 fichiers)

> Tu es directeur artistique et intégrateur pour une marque de basiques haut de
> gamme, **perfectwhitetee**. Tu produis 5 visuels publicitaires statiques en
> HTML/CSS pur, rendus à **1080 × 1920 px exactement**, destinés à Meta Stories
> et Reels.
>
> **Contraintes absolues**
> - Tout est composé en CSS. Aucune image générée, aucun SVG décoratif, aucune
>   icône. Les photographies sont des emplacements vides et étiquetés.
> - Typographie en minuscules partout, ponctuation correcte, aucun point
>   d'exclamation, aucun emoji.
> - Une seule graisse d'affichage : `font-weight: 300`. Ne demande jamais de
>   gras — la fonte n'a que la coupe Light sous licence et le navigateur
>   fabriquerait un faux gras.
>
> **Palette (tokens CSS)**
> ```
> --paper:      #F2EEE8   /* crème chaud, jamais du blanc pur */
> --paper-deep: #E7E2DA   /* fond du slot photo */
> --ink:        #14120F   /* noir doux, jamais #000 */
> --muted:      #6E6862   /* lignes d'attribution uniquement */
> --rule:       #CFC8BE
> --pad:        92px      /* marge extérieure sur 1080 */
> ```
>
> **Typographie**
> ```
> --display: "Sofia Pro", "Helvetica Neue", Helvetica, Arial, sans-serif;  /* 300 */
> --label:   "Function Pro", "Helvetica Neue", Helvetica, Arial, sans-serif;
> ```
> | Rôle | Fonte | Taille | Interlettrage | Interligne |
> |---|---|---|---|---|
> | citation Ad 1 | display | 66px | −0.012em | 1.20 |
> | titre Ad 2 | display | 96px | −0.028em | 1.06 |
> | citation Ad 2 | display | 40px | −0.012em | 1.32 |
> | citation cartons | display | 78px | −0.012em | 1.20 |
> | attribution | label | 24px | +0.15em, MAJUSCULES | — |
> | wordmark | label | 34px | +0.01em | — |
> | étoiles | display | 25px | +0.30em | — |
>
> L'affichage porte un interlettrage négatif parce que la Sofia Pro Light est
> dessinée lâche : au-delà de 66px les blancs de mot s'ouvrent. L'attribution
> fait l'inverse (+0.15em, capitales) parce que du Light à 24px se referme et
> devient de la boue sur un téléphone.
>
> **Grain argentique** — procédural, jamais une texture importée : un SVG
> `feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3"`,
> désaturé par `feColorMatrix saturate 0`, tuile de 260px, posé **uniquement
> sur la photographie**, `opacity: .30`, `mix-blend-mode: multiply`. Jamais sur
> le texte.
>
> **Slot photo vide** — tant qu'aucune photo approuvée n'est câblée, le bloc
> affiche un aplat `--paper-deep` avec des hachures
> `repeating-linear-gradient(-45deg, #DFDAD2 0 2px, #E7E2DA 2px 22px)` et le
> libellé du slot centré, 26px, +0.16em, majuscules, `#9A938B`. Jamais une
> image de remplacement, jamais quelque chose de généré.
>
> Commence par me livrer `tokens.css` contenant tout ce qui précède. Je te
> demanderai les 5 gabarits ensuite, un par un.

## A2 · Ad 1 — « the search »

> Sur la base de `tokens.css`, produis `ad1-the-search.html`, 1080 × 1920.
>
> **L'idée** — l'export d'avis clients est plein de femmes qui décrivent la
> chasse à ce produit **avec le nom de la marque**, avant de connaître la
> marque. L'ad met la phrase de la cliente sur la page puis la signe avec le
> wordmark. Le lecteur lit « the perfect white tee » comme une description, la
> retrouve trois lignes plus bas comme un nom, et referme la boucle lui-même.
> On n'affirme rien, on ne vend rien : la reconnaissance fait le travail.
>
> **Structure**
> ```
> y 0     photographie, 1080 × 1120, background-size: cover,
>         crop piloté par background-position, + calque de grain
> y 1120  panneau crème plein cadre jusqu'en bas, padding 120px 92px 0
>           ★★★★★                    (25px, +0.30em, --ink)
>           citation                 (margin-top 34px, 66px, max-width 830px)
>           attribution              (margin-top 50px)
>           wordmark                 (margin-top 46px, --ink)
> y 1920
> ```
>
> **Contenu, au mot près**
> - citation : `“i had been searching for the perfect white tee for a long time.”`
> - attribution : `hillary t. · verified review`
> - wordmark : `perfectwhitetee`
> - libellé du slot : `photo slot 1 — approved asset required · harley, white · natural light, worn-in, mid-moment · face may crop`
>
> **Quatre décisions à respecter, pas à améliorer**
> 1. **La coupe à y1120.** Le texte est sur le crème, jamais sur la photo. Il
>    reste lisible quelle que soit la photo approuvée, et la photo reste une
>    photo au lieu de devenir un fond avec des mots dessus.
> 2. **La citation est bridée à 830px, pas aux 896px de la colonne.** Ça force
>    la césure après « searching » puis après « white », donc « the perfect
>    white tee » se lit d'un bloc sur les lignes 2 et 3. Cette phrase doit
>    survivre intacte : c'est tout le mécanisme.
> 3. **Les ~270px de crème vide en bas sont voulus.** En Stories et Reels les
>    ~320px du bas sont mangés par l'UI de la plateforme. Une bande crème propre
>    se lit comme une intention ; un wordmark à moitié caché derrière un bouton
>    « Envoyer un message » se lit comme de l'amateurisme.
> 4. **Le wordmark est serré (+0.01em, quasi rien).** Un interlettrage large
>    casse le mot en lettres et la reconnaissance meurt.
>
> HTML seul, commenté, sans framework, sans JS.

## A3 · Ad 2 — « nobody stops at one. »

> Sur la base du même `tokens.css`, produis `ad2-nobody-stops-at-one.html`,
> 1080 × 1920.
>
> **L'idée** — le réachat est le signal commercial le plus fort de tout le
> corpus d'avis : trois couleurs, quatre, six, huit, en boucle. L'ad énonce le
> comportement à plat et laisse une cliente le prouver. Le titre dit que
> personne ne s'arrête à un ; l'avis dit huit. Cet écart, c'est l'ad — et c'est
> chaleureux plutôt que vantard : la marque ne dit jamais que le tee est bien,
> c'est une cliente qui dit qu'elle en a acheté huit.
>
> **Structure — inversée face à l'Ad 1, volontairement**
> ```
> y 0     panneau crème, hauteur 800px, padding 250px 92px 0
>           wordmark      (34px, --muted)
>           titre         (margin-top 96px, 96px, césure forcée après "nobody")
>           citation      (margin-top 74px, 40px, interligne 1.32)
>           attribution   (margin-top 26px)
> y 800   photographie, 1080 × 1120, + grain, débordant franchement du bas
> y 1920
> ```
>
> **Contenu, au mot près**
> - wordmark : `perfectwhitetee`
> - titre : `nobody` / saut de ligne / `stops at one.`
> - citation : `“i now own 8 in various colors.”`
> - attribution : `natalie t. · verified review`
> - libellé du slot : `photo slot 2 — approved asset required · harley colour run · hanging flats or folded stack, 4–6 colours · natural light, soft shadow`
>
> **Trois décisions à respecter**
> 1. **Inversion assumée** — texte en haut, image en bas ; pas d'étoiles ;
>    l'image déborde au lieu d'être coupée. Le brief interdit de soumettre des
>    variations mineures d'un même concept : les deux ads ne doivent pas
>    partager de squelette.
> 2. **La césure après « nobody » est forcée.** Sur une seule ligne ça passe,
>    de justesse, et ça se lit comme une légende. Cassé, ça se lit comme une
>    affirmation et l'œil tombe sur « stops at one. » comme sur un deuxième
>    temps.
> 3. **Le wordmark est en `--muted` ici, pas en `--ink`.** En haut de mise en
>    page c'est un ours de journal, pas une chute. L'Ad 1 a besoin qu'il
>    atterrisse ; l'Ad 2 a besoin qu'il s'efface et laisse le titre tenir le
>    cadre.
>
> HTML seul, commenté.

## A4 · Les trois cartons vidéo

> Toujours sur `tokens.css`, produis trois fichiers 1080 × 1920 en crème plein
> cadre, sans photographie et sans grain. Ce sont des raccords cut dans un
> montage : le passage franc au crème donne son rythme à l'édit et fait
> atterrir l'avis comme un temps, pas comme un sous-titre qui se bat avec
> l'image.
>
> **`card-quote-a.html`** — bloc centré verticalement, `padding: 0 92px`,
> aligné à gauche :
> ```
> ★★★★★                              (margin-bottom 44px)
> “reaching for it every day.”       (78px)
> rachel l. · verified review        (margin-top 56px)
> ```
>
> **`card-quote-b.html`** — même gabarit, exactement :
> ```
> ★★★★★
> “i now own 8 in various colors.”
> natalie t. · verified review
> ```
>
> **`card-end.html`** — centré verticalement **et** horizontalement, aucune
> étoile, aucune attribution :
> ```
> the harley.          (74px, display, −0.02em)
> perfectwhitetee      (74px, label, +0.01em, margin-top 26px)
> ```
> Les deux lignes sont à la même taille et simplement empilées : le nom du
> produit et le nom de la marque sont la même promesse.

## A5 · Le prompt de contrôle (à passer après coup)

> Voici mes 5 fichiers HTML. Audite-les contre la spec, sans rien reformuler
> ni « améliorer » :
> 1. Est-ce qu'un `font-weight` supérieur à 400 apparaît quelque part ? C'est
>    une erreur bloquante.
> 2. Est-ce que `#000` ou `#FFF` apparaît quelque part ? Erreur bloquante.
> 3. Est-ce que le grain touche autre chose que la photographie ?
> 4. Sur l'Ad 1, la citation casse-t-elle bien après « searching » puis après
>    « white » ? Sinon, ajuste la `max-width`, pas la taille de police.
> 5. Sur l'Ad 2, « nobody » est-il seul sur sa ligne ?
> 6. Y a-t-il un élément de contenu dans les 320px du bas (zone UI plateforme) ?
> 7. Un point d'exclamation, une majuscule parasite, un emoji ?
>
> Réponds en tableau, une ligne par point, verdict + correctif exact. Ne me
> renvoie pas les fichiers si tout passe.

---

# B · Prompts image — les deux slots photo

**Statut : comp et recherche visuelle.** Le brief interdit les personnes et les
produits générés. Sers-t'en pour cadrer, valider une lumière, montrer une
direction — puis shoote pour de vrai avec `research/shot-list.md`.

La direction artistique demandée est : lumière naturelle, texture pellicule ou
jetable, coton porté, cheveux défaits, imperfection, **rien de surproduit**. Le
risque n'est pas de faire trop simple, c'est de faire trop propre — d'où les
formulations ci-dessous, qui poussent explicitement vers le brut.

## B1 · Slot 2 (le plus facile — pas de visage, pas de modèle)

**ChatGPT / GPT Image**

> Photographie éditoriale au format vertical 4:5, prise au téléphone, lumière
> naturelle uniquement. Cinq t-shirts en coton du même modèle, en cinq couleurs
> différentes — blanc, os, gris chiné, sable, noir — suspendus sur une simple
> tringle métallique, épaules qui se chevauchent légèrement. Vue de face, à
> environ 1,5 m, appareil à mi-hauteur des vêtements. Lumière de fenêtre
> latérale, jour couvert, ombre douce et longue portée sur le mur. Mur de fond
> uni : plâtre blanc cassé, texture visible, aucun motif, aucune affiche. Un
> ourlet pend de travers, un cintre est mal espacé — l'ensemble n'est
> délibérément pas aligné. Grain argentique fin, contraste bas, blancs légèrement
> crème et non pas purs. De l'air autour des vêtements, ils ne touchent aucun
> bord du cadre.
>
> À exclure : flash, soleil direct, éclairage de plafond, fond studio en
> cyclorama, grille parfaitement alignée, retouche, filtre, virage colorimétrique,
> HDR, flou d'arrière-plan artificiel, logo, texte, filigrane, personne,
> main, mannequin.

**Gemini / Nano Banana**

> Génère une photo verticale 4:5, style photographie argentique amateur prise
> près d'une fenêtre.
>
> Sujet : cinq t-shirts coton identiques en cinq coloris (blanc, os, gris
> chiné, sable, noir), suspendus côte à côte sur une tringle en métal nu, les
> épaules se chevauchant un peu.
> Cadrage : de face, hauteur du milieu des vêtements, recul ~1,5 m, marge d'air
> tout autour — l'image sera recadrée ensuite en 1080×1120.
> Lumière : une seule source, fenêtre sur le côté, ciel couvert. Ombre portée
> douce sur le mur. Aucune autre source.
> Décor : mur uni blanc cassé, plâtre légèrement irrégulier.
> Traitement : grain de pellicule visible, contraste bas, blancs crème et non
> pas blancs purs, aucune saturation ajoutée.
> Imperfection obligatoire : un ourlet de travers et un espacement inégal entre
> deux cintres. Un alignement parfait rendrait l'image inutilisable.
>
> Ne pas produire : flash, soleil dur, plafonnier, studio, personne, main,
> mannequin, logo, texte, filigrane, filtre, effet HDR, bokeh artificiel.

## B2 · Slot 1 (une personne, un tee porté)

**ChatGPT / GPT Image**

> Photographie éditoriale verticale 4:5, prise au téléphone, lumière naturelle.
> Une femme dans un t-shirt blanc en coton visiblement porté et lavé — plis
> marqués, tombé souple, surtout pas neuf. Instant saisi juste avant ou juste
> après la pose, jamais la pose : elle remonte une manche sur son avant-bras,
> le regard hors champ, en train de parler. Cheveux non coiffés. Cadrage sur
> les épaules, la clavicule, le tombé de la manche, l'ourlet sur la taille du
> jean — **le visage peut être coupé par le bord du cadre**, le sujet est le
> vêtement vécu, pas elle qui regarde l'objectif. Lumière de fenêtre latérale,
> fin de matinée, ciel couvert. Fond ordinaire et discret : un mur, un coin de
> cuisine. Grain argentique, mise au point légèrement molle, contraste bas,
> blancs crème.
>
> À exclure : regard caméra, sourire posé, soleil direct, ombre dure sur le
> visage, flash, plafonnier, t-shirt neuf ou repassé, stylisme, retouche de
> peau, mode portrait, bokeh artificiel, filtre, HDR, logo, texte, filigrane.

**Gemini / Nano Banana**

> Génère une photo verticale 4:5, esthétique appareil jetable / photo prise par
> un proche.
>
> Sujet : une femme, t-shirt blanc en coton déjà porté et lavé, plis visibles,
> tombé relâché. Elle remonte une manche, regarde hors champ, en pleine phrase.
> Cheveux défaits, aucun stylisme.
> Cadrage : épaules, clavicule, tombé de la manche. Le visage peut sortir du
> cadre par le haut — c'est acceptable et même souhaitable. Le sujet est le
> vêtement porté au quotidien.
> Lumière : fenêtre sur le côté, ciel couvert, fin de matinée. Aucune autre
> source, pas de réflecteur.
> Décor : ordinaire et calme — un mur, un plan de cuisine. Rangé dans le cadre,
> pas rangé dans la pièce.
> Traitement : grain de pellicule, netteté légèrement molle, contraste bas,
> blancs crème plutôt que blancs purs.
>
> Ne pas produire : regard caméra, sourire posé, soleil direct, flash,
> plafonnier, t-shirt neuf, peau retouchée, mode portrait, bokeh artificiel,
> filtre, HDR, logo, texte, filigrane.

## B3 · Prompt de recadrage / itération

> Reprends cette image et ne change qu'une chose à la fois. Elle sera recadrée
> en 1080 × 1120 px, c'est-à-dire un rectangle presque carré, et le texte
> passera **en dessous** — donc rien d'important ne doit se trouver dans les
> 15 % inférieurs du cadre.
>
> Itérations à essayer, une par sortie :
> - recule de 30 cm, plus d'air autour du sujet
> - baisse encore le contraste, remonte le grain
> - décale la fenêtre plus vers le côté, allonge l'ombre
> - remplace le plan par le moment juste après : elle a fini de remonter la
>   manche et laisse retomber le bras

---

# C · Prompt one-shot — l'ad entière en une image

**Moodboard uniquement.** Aucun générateur ne place du texte au pixel près, et
ces maquettes tiennent précisément à des valeurs au pixel : la coupe à y1120,
la citation bridée à 830px, les 270px de crème en bas. Utilise C pour montrer
une intention en réunion, jamais pour produire un fichier livré.

Gemini / Nano Banana est nettement meilleur que GPT Image sur le rendu du texte
dans l'image ; commence par lui.

> Génère une publicité verticale 9:16 pour une marque de basiques haut de gamme.
> Composition en deux blocs empilés, séparés par une coupe nette et horizontale
> aux **58 % de la hauteur**.
>
> **Bloc du haut (58 %)** — une photographie : une femme en t-shirt blanc coton
> porté, lumière de fenêtre latérale, jour couvert, instant non posé, regard
> hors champ, cheveux défaits, grain argentique. Le visage peut être coupé.
>
> **Bloc du bas (42 %)** — un aplat crème chaud `#F2EEE8`, aucune photographie,
> texte aligné à gauche avec une marge intérieure généreuse, en noir doux
> `#14120F` :
> ```
> ★★★★★
>
> “i had been searching for the perfect white tee
> for a long time.”
>
> HILLARY T.  ·  VERIFIED REVIEW
>
> perfectwhitetee
> ```
> La citation est en sans-serif géométrique très fine, en minuscules, grande,
> sur trois lignes, avec un interlettrage serré. L'attribution est bien plus
> petite, en capitales, très espacée, en gris chaud. Le wordmark est en bas,
> petit, serré, en noir.
>
> Laisse environ **14 % de crème complètement vide sous le wordmark** : cette
> zone est masquée par l'interface de la plateforme.
>
> Aucune bordure, aucun cadre, aucun bouton, aucun badge, aucun prix, aucune
> icône, aucun logo autre que le mot `perfectwhitetee` en toutes lettres,
> aucune majuscule ailleurs que dans la ligne d'attribution, aucun point
> d'exclamation. Blanc pur et noir pur interdits.

Variante Ad 2, même prompt en remplaçant les deux blocs :

> Inverse la composition : le bloc crème occupe les **42 % du haut**, la
> photographie les 58 % du bas et déborde du bord inférieur. Pas d'étoiles. La
> photographie montre cinq t-shirts du même modèle en cinq couleurs suspendus
> sur une tringle. Le texte du bloc crème, aligné à gauche :
> ```
> perfectwhitetee            (petit, gris chaud, en haut)
>
> nobody
> stops at one.              (très grand, deux lignes, césure obligatoire)
>
> “i now own 8 in various colors.”   (moyen)
> NATALIE T.  ·  VERIFIED REVIEW     (petit, capitales, espacé, gris)
> ```

---

# D · Boucler la production

Une fois la photo retenue — shootée, pas générée :

1. Déposer le fichier dans `assets/photos/`.
2. Le déclarer dans `ads.config.json` :
   ```json
   { "id": "Ad1", "photo": "assets/photos/harley_white.jpg",
     "photoPosition": "center 38%" }
   ```
   `photoPosition` est un `background-position` CSS : il règle le recadrage
   **dans** le slot 1080 × 1120 sans jamais toucher au fichier source.
3. `npm run render` → PNG 1080 × 1920 dans `build/`.

Le renderer refuse d'écrire un nom de fichier propre tant que l'ad n'est pas
réellement finie : sans fonte approuvée ou sans photo approuvée, il tamponne
`_PREVIEW` et dessine le slot vide en hachures étiquetées. Un brouillon ne peut
donc pas être confondu avec un livrable.
