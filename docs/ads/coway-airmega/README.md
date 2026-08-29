# Coway Airmega — Storytelling Facebook Ad (Trial Task)

> ## ⚠️ MISE À JOUR — VO reçues, plan révisé
>
> Les VO ont été livrées et mesurées (`TIMING.md`). Trois décisions du présent document sont **caduques** :
>
> 1. **La durée n'est plus une hypothèse : la pub fait ~61 s.** `body_h.mp3` = 61,47 s et contient le script
>    intégral, hook compris. Le débat 30 s / 60 s de la §3 ci‑dessous est tranché par les fichiers.
> 2. **Les clips IA sont désormais dans le périmètre**, sur décision assumée : montage hybride Kling + réel.
>    La §2 ci‑dessous documente le risque, elle ne décrit plus le plan retenu. Voir `KLING.md`.
> 3. **Filtration : 3 étages, pas 4**, et le grand anneau frontal ne change pas de couleur. Voir `PRODUCT.md`.
>
> 4. **Pas d'appareil physique, pas d'asset marque.** Plans produit générés depuis les photos de la fiche
>    Amazon (start frame composite), B‑roll réel sourcé sur TikTok. Script respecté **mot pour mot**.
>
> 5. **Plus de text‑to‑video.** Tous les plans passent en image‑to‑video depuis un start frame contrôlé :
>    c'est la seule façon de tenir le niveau de réalisme exigé. Voir `REALISME.md`.
>
> Documents à jour : `TIMING.md` · `PRODUCT.md` · `KLING.md` · `BIBLE.md` · `REALISME.md` · `STARTFRAMES.md`
> · `PRODUCTION.md` · `PROMPTS.md`.
> `SHOTLIST.md` reste valable pour la **structure narrative et le pacing**, mais ses timecodes (calés sur 30 s)
> sont à remplacer par ceux de `TIMING.md`.


Dossier de production. Lire dans cet ordre :

1. `README.md` (ce fichier) — analyse du brief, contraintes, décisions
2. `TIMING.md` — **mesures réelles des VO**, carte des pauses, timeline phrase par phrase
3. `PRODUCT.md` — specs vérifiées de l'AP‑1512HH, features utilisables à l'écran
4. `KLING.md` — répartition IA / réel, méthode start frame, contraintes 9:16 → 4:5
5. `BIBLE.md` — **personnages, décors, lumière** : à figer avant toute génération
6. `MAISON.md` — **plan coté, base de données décor** · `NOMENCLATURE.md` — inventaire objet par objet
7. `GENERATION.md` — **les 6 prompts de décor assemblés, prêts à coller**
8. `REALISME.md` — **les 8 tells d'une image IA et le correctif de chacun**, blocs de prompt fixes
9. `STARTFRAMES.md` — **les 10 plates de décor + les 28 start frames**, prompt par prompt
10. `PRODUCTION.md` — **conducteur 36 plans timecodé**, versions A et B, plan de sourcing TikTok
11. `PROMPTS.md` — prompts d'**animation Kling**, plan par plan
12. `SHOTLIST.md` — structure narrative, pacing (timecodes 30 s obsolètes)
13. `SOURCING.md` — critères de sélection des rushes, graphismes
14. `DELIVERY.md` — son, captions, specs d'export, QC avant envoi

---

## 1. Ce que demande le brief

| Élément | Valeur |
|---|---|
| Produit | Coway Airmega (ASIN `B01728NLRG`) — **à confirmer** : très probablement l'AP‑1512HH « Mighty » |
| Format | Facebook video ad, **4:5**, 1080×1350 |
| Durée annoncée | 30 secondes |
| Livrables | **2 versions**, une par hook |
| VO | Femme américaine, 35–45 ans |
| Interdiction explicite | **« Please refrain from using AI clips completely. »** |

Ce qui est réellement évalué (le brief le dit) : la capacité à transformer une VO en **histoire visuelle**, le
**visual matching** (chaque plan justifié par ce qui est dit), la **progression story → problème → produit →
solution**, le **pacing** et les pattern interrupts, l'intégration produit non‑publicitaire, le son et les captions.
Le rendu doit ressembler à une vraie pub direct‑response, pas à un diaporama de stock.

---

## 2. Point bloquant n°1 : Kling est hors‑jeu pour les plans livrés

Le brief interdit les clips IA **explicitement et sans nuance**. Kling est un générateur de vidéo IA : tout plan
Kling dans le montage final est une violation directe de la seule contrainte écrite en gras du brief.

Sur ce type de test, les évaluateurs cherchent activement les artefacts IA (mains, textures de tissu, dérive des
détails, physique des particules, logos illisibles, micro‑morphing sur les visages). Un seul plan repéré et le test
est terminé, quelle que soit la qualité du montage.

**Décision : zéro clip généré (Kling, Runway, Sora, Veo…) dans les deux exports.**

Où l'IA reste acceptable — parce que ce ne sont pas des *clips* :

| Usage | Verdict |
|---|---|
| Voix off synthétique (ElevenLabs…) | ✅ acceptable — l'interdiction porte sur les clips ; une vraie voix humaine reste supérieure si dispo |
| Transcription / captions automatiques (Premiere, CapCut) | ✅ acceptable |
| Upscale, denoise, rotoscopie, masquage auto | ✅ acceptable (retouche, pas génération) |
| Kling / Runway pour un **animatic interne** non livré | ⚠️ toléré mais inutile — un animatic sur images fixes fait le même travail plus vite |
| Kling pour un plan du montage final | ❌ **non** |

Si l'objectif est malgré tout de tester Kling, le faire sur un projet séparé, pas sur ce test.

---

## 3. Point bloquant n°2 : le script ne tient pas en 30 secondes

Script Hook 1 : **210 mots**.

| Débit | Durée |
|---|---|
| 160 mots/min (narratif posé) | ~79 s |
| 185 mots/min (DR standard) | ~68 s |
| 210 mots/min (très rapide, limite du confortable) | ~60 s |

Impossible de dire 210 mots en 30 s. Le brief se contredit : « Create a 30 second ad **using the voiceover script
below** ». Deux lectures possibles, et couper la copy d'un client sans le dire est aussi risqué que dépasser.

**Décision retenue :** produire le **cut 30 s** comme livrable principal (la spec de durée est chiffrée, donc
prioritaire), en conservant **tous les beats nommés dans les Editing Requirements** — `she woke up congested`,
`But then I started noticing it`, la révélation produit, le payoff filtre. Le script complet (~60 s) est monté en
parallèle : les mêmes rushes, un seul re‑cut, coût marginal faible.

**Livraison :** 2 exports 30 s (Hook 1 / Hook 2) + mention dans le message d'envoi que le script complet fait ~60 s,
avec le lien vers les versions longues. Ça transforme la contradiction du brief en preuve de jugement plutôt qu'en
erreur. Les lignes coupées pour le 30 s sont marquées `[CUT‑30]` dans `SHOTLIST.md`.

---

## 4. Incohérences relevées dans le brief

- Les Editing Requirements demandent d'introduire le produit sur la ligne **« That's how I found the Coway
  Airmega. »** — cette phrase **n'existe pas** dans le script. L'équivalent est : *« So, I asked my doctor friend
  about it and she recommended this purifier from Coway. »* → c'est **là** que se place la révélation produit.
- Hook 2 est un hook seul (22 mots), sans corps de script. Il ne remplace pas l'histoire : il se pose **avant**
  elle. Voir `SHOTLIST.md` §Version B pour le raccord VO à enregistrer.
- Le lien produit n'a pas pu être ouvert depuis cet environnement (proxy). **Vérifier le modèle exact et ses
  fonctions avant de graphiquer les features** (anneau lumineux, auto mode, étages de filtration, niveau sonore en
  dB). Toute feature affichée à l'écran doit être vraie pour ce modèle précis.

---

## 5. Structure narrative retenue

Le script contient déjà sa propre dramaturgie. Le montage doit la rendre lisible **son coupé** :

```
SETUP        L'invitée arrive              chaud, lumière dorée, handheld, plans qui respirent
INCIDENT     « this much dust? »           doigt sur l'étagère → gros plan poussière
DÉNI         « I laughed it off »          léger, 3 cuts rapides (chien / cuisson / route)
INTERRUPT    « But then I started... »     ⚡ musique qui tombe, grade qui refroidit, push‑in
PREUVE       poussière qui revient, rayon  macro particules — le plan qui vend le problème
SOLUTION     recommandation → Coway        révélation produit, la musique remonte
MÉCANISME    HEPA, capteur, auto           graphismes + macro réelle
PAYOFF       le filtre sale                le money shot, silence avant
CTA          end card                      « Shop below » + flèche
```

Les deux pattern interrupts sont : **« But then I started noticing it »** (rupture son + grade) et **le filtre
sale** (rupture de silence). Tout le reste du pacing sert ces deux moments.

---

## 6. Marche à suivre

| # | Étape | Sortie |
|---|---|---|
| 1 | Confirmer le modèle exact via l'ASIN + relever les vraies specs | fiche features validée |
| 2 | Enregistrer la VO (Hook 1, Hook 2, raccord, version 30 s + version longue) | `vo/*.wav` |
| 3 | Poser la VO sur la timeline, marquer chaque beat | timeline de référence |
| 4 | Tournage perso au téléphone (liste dans `SOURCING.md`) | rushes UGC |
| 5 | Sourcing stock + assets produit officiels | bibliothèque de plans |
| 6 | Graphismes AE (HEPA, AQI, end card) | `gfx/*.mov` alpha |
| 7 | Montage Hook 1 30 s → validation pacing son coupé | V1 |
| 8 | Sound design + captions + text overlays | V2 |
| 9 | Décliner Hook 2 (seul le début change) | V2‑B |
| 10 | Versions longues ~60 s (re‑cut des mêmes rushes) | bonus |
| 11 | QC (`DELIVERY.md`) puis export 4:5 | livrables finaux |

Point critique de l'étape 4 : **l'accès physique au produit**. Sans l'appareil, le plan du filtre sale — le
meilleur moment de la pub — dépend d'assets tiers. Voir `SOURCING.md` §3 pour les solutions de repli.
