# DELIVERY — son, captions, export, QC

## 1. Sound design

**Musique.** Une seule piste (Epidemic Sound / Artlist), structure en trois temps :
- 0:00 → 0:14,5 : nappe légère, ton chaleureux, peu de percussions ;
- 0:14,5 (interrupt) : **coupe de 0,4 s**, puis reprise sur une texture différente — sub + pulse, tension ;
- 0:20 (révélation) : résolution harmonique, la mélodie revient ;
- 0:27,5 (filtre sale) : **coupe sèche**, ~0,5 s de quasi‑silence, puis résolution finale sur le CTA.

Les deux silences sont les moments les plus importants du mix. Ne pas les combler.

**SFX** — un par intention, jamais deux qui se chevauchent :

| Moment | Effet |
|---|---|
| Ouverture | souffle d'air très doux |
| Doigt sur l'étagère | frottement sec |
| Énumération dog/cooking/traffic | 1 accent percussif par cut |
| Interrupt | riser inversé + impact sub |
| Tampon « 1 DAY LATER » | thud |
| Rideau / rayon | glissement + nappe aérienne |
| Révélation produit | swell + chime UI |
| Couches HEPA | ticks discrets |
| Mode auto | bip capteur + montée ventilateur |
| Ouverture façade | clip mécanique |
| End card | stinger |

Le brief est explicite : **ne pas surcharger**. La VO reste intelligible en permanence.

**Niveaux.** VO ‑3 à ‑6 dB au‑dessus du lit musical. Ducking du bed à ‑18/‑22 LUFS sous la VO. Master ~‑14 LUFS
intégré, true peak ‑1 dBTP. Vérifier le mix **au casque et sur haut‑parleur de téléphone**.

---

## 2. Captions et text overlays

Deux couches distinctes, à ne pas confondre :

**Captions** (permanentes, tout le long) — Premiere « Transcribe sequence » ou CapCut, puis correction manuelle.
- 2 à 4 mots par ligne, jamais plus de 2 lignes ;
- typo sans‑serif très grasse (Inter / Poppins / Montserrat ExtraBold), blanc, contour ou ombre douce ;
- placement **centre‑bas mais au‑dessus des 12 % inférieurs** (UI Facebook) ;
- mot‑clé de chaque phrase mis en couleur (bleu produit ou ambre) — `dust`, `HEPA`, `automatically`, `filter` ;
- animation : pop simple, pas de karaoké mot à mot sur toute la durée (fatigue visuelle).

**Text overlays** (sélectifs, ~7 sur 30 s) — plein cadre ou tampons, typo plus grosse que les captions :
`the air in my house` · `this much dust?` · `DOG / COOKING / TRAFFIC` · `But then I started noticing it.` ·
`1 DAY LATER` · `you can actually see it` · `TRUE HEPA` · `AUTO MODE` · `SHOP BELOW`

Ne jamais superposer un overlay et une caption au même endroit du cadre.

---

## 3. Specs d'export

| Paramètre | Valeur |
|---|---|
| Ratio | **4:5** |
| Résolution | 1080 × 1350 |
| Codec | H.264, profil High |
| Débit | 10–12 Mb/s VBR 2 passes |
| Frame rate | 30 fps (constant) — 24 fps accepté si tous les rushes suivent |
| Audio | AAC 192 kb/s, 48 kHz, stéréo |
| Conteneur | `.mp4` |
| Zone de sécurité | rien d'essentiel dans les 12 % du haut ni les 12 % du bas |

Nommage :
```
coway_airmega_hook1_4x5_30s.mp4
coway_airmega_hook2_4x5_30s.mp4
coway_airmega_hook1_4x5_60s.mp4   (bonus, script complet)
coway_airmega_hook2_4x5_60s.mp4   (bonus, script complet)
```

---

## 4. QC avant envoi

**Conformité au brief**
- [ ] Aucun clip généré par IA dans le montage — vérification plan par plan.
- [ ] 2 versions livrées, une par hook.
- [ ] 4:5, 1080 × 1350.
- [ ] Produit absent avant la ligne de recommandation (version A) ; seulement teasé, jamais révélé, dans le hook 2.
- [ ] Captions présentes du premier au dernier mot.
- [ ] Toutes les features affichées correspondent au modèle réel.

**Qualité de montage**
- [ ] Lecture **son coupé** : l'histoire se comprend.
- [ ] Lecture **en ×2** : aucun temps mort.
- [ ] Les 3 premières secondes tiennent seules (test du scroll).
- [ ] Aucun plan répété deux fois dans le montage.
- [ ] Les deux pattern interrupts sont audibles ET visibles.
- [ ] Étalonnage cohérent entre rushes perso, stock et assets produit (LUT commune + match manuel).

**Technique**
- [ ] Master ~‑14 LUFS, true peak ‑1 dBTP.
- [ ] Aucun clic ni coupure audio sur les raccords.
- [ ] Test de lecture sur un vrai téléphone, dans le fil Facebook, son coupé puis son activé.
- [ ] Aucune caption sous les 12 % inférieurs.

---

## 5. Message d'envoi — points à mentionner

À écrire noir sur blanc plutôt que de laisser l'évaluateur le découvrir :

1. **Zéro clip IA**, conformément au brief — préciser l'origine des rushes (tournage perso + stock sous licence +
   assets produit).
2. **La durée** : le script fait 210 mots (~60 s à débit direct‑response). Livraison en 30 s conformément à la spec,
   en conservant tous les beats nommés dans les Editing Requirements ; versions longues du script complet fournies
   en bonus.
3. **La ligne de révélation** : les Editing Requirements citent *« That's how I found the Coway Airmega »*, absente
   du script — le produit est donc introduit sur *« she recommended this purifier from Coway »*.
4. **La voix off** si elle est synthétique, et **l'origine des assets produit** s'ils viennent de la marque.
