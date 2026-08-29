# TIMING — mesures réelles des VO

Mesuré avec ffmpeg/ffprobe + alignement forcé sur le script. Les durées et la carte des pauses sont **exactes** ;
le découpage phrase par phrase est estimé à ±0,3 s (à verrouiller sur la timeline en 2 min).

## Fichiers

| Fichier | Durée | Parole nette | Débit |
|---|---|---|---|
| `vohooc1.mp3` (Hook 1) | **5,43 s** | 5,14 s | 233 mots/min |
| `hooc2.mp3` (Hook 2) | **6,22 s** | 5,33 s | 248 mots/min |
| `body_h.mp3` | **61,47 s** | 51,61 s | 244 mots/min |

Débit homogène ~240 mots/min sur les trois fichiers : c'est une lecture **très rapide** (une VO DR standard tourne
à 180–200). C'est ce qui permet de faire tenir 210 mots en 61 s.

## Constat n°1 — `body_h` contient déjà le script complet, hook compris

210 mots pour 51,6 s de parole nette = 244 mots/min, exactement le débit des deux hooks. Le fichier body démarre
donc sur *« I didn't realize how bad the air in my house had gotten… »* : le fichier `vohooc1.mp3` en est un
doublon isolé.

**Conséquence sur le montage :**

| Version | Assemblage | Durée |
|---|---|---|
| **A — Hook 1** | `body_h` seul, tel quel | **61,5 s** |
| **B — Hook 2** | `hooc2` + `body_h` amputé de sa première phrase (coupe à ~6,50 s) | **~61,2 s** |

Le fichier `vohooc1.mp3` ne sert que si tu préfères sa prise à celle contenue dans le body — dans ce cas :
`vohooc1` + `body_h` coupé à 6,50 s = 60,4 s.

## Constat n°2 — la pub fait 61 s, pas 30 s

La VO est enregistrée. Le format est donc **~61 s**, sauf à re-découper l'audio. Le brief demandait 30 s : le point
est désormais tranché par les fichiers, pas par une estimation.

Deux options, à trancher :
- **Livrer à 61 s** avec le script intégral (recommandé : c'est la VO fournie, montée telle quelle) ;
- **Livrer aussi un cut 30 s** en supprimant 5 phrases dans l'audio — coupes propres possibles, les pauses
  existent : retirer `I laughed it off at first` (10,97→12,99), `I just figured that was normal` (16,84→18,43),
  `My bedroom feeling stuffy` (22,39→24,50), `quiet enough… while I sleep` (46,93→49,56), `Now it's one of those
  things` (49,56→53,02). Total retiré ≈ 12,6 s → ~49 s. Pour descendre à 30 s il faudrait sacrifier des beats que
  les Editing Requirements citent nommément : **déconseillé**.

## Carte des pauses — points de coupe invisibles

Silences réels ≥ 0,30 s dans `body_h`. Poser les cuts au **centre** de ces pauses : le raccord est inaudible.

| Pause | Durée | Point de coupe |
|---|---|---|
| 4,27 → 5,03 | 0,76 s | **4,65** |
| 6,21 → 6,80 | 0,58 s | **6,50** ← fin du hook / début du corps |
| 10,57 → 11,37 | 0,80 s | **10,97** |
| 12,71 → 13,27 | 0,56 s | **12,99** |
| 19,23 → 19,53 | 0,30 s | **19,38** |
| 25,65 → 26,08 | 0,42 s | **25,87** |
| 28,27 → 28,65 | 0,38 s | **28,46** |
| 30,71 → 31,45 | 0,73 s | **31,08** ← révélation produit |
| 39,25 → 39,82 | 0,57 s | **39,53** |
| 51,87 → 52,56 | 0,69 s | **52,22** |
| 55,03 → 55,84 | 0,82 s | **55,44** ← avant le CTA |
| 61,08 → 61,41 | 0,32 s | fin |

Les quatre plus longues (0,73 s à 0,82 s) sont les respirations à exploiter : **6,50** (entrée dans l'histoire),
**10,97**, **31,08** (révélation produit), **55,44** (avant le CTA). Ce sont les emplacements naturels des
pattern interrupts et des respirations musicales.

## Timeline phrase par phrase (Version A, ±0,3 s)

| # | in | out | dur | ligne |
|---|---|---|---|---|
| 1 | 0,00 | 6,50 | 6,50 | I didn't realize how bad the air in my house had gotten until my sister stayed with me for the weekend. |
| 2 | 6,50 | 10,97 | 4,47 | The first morning, she woke up congested and asked me if I always had this much dust in the house. |
| 3 | 10,97 | 12,99 | 2,02 | I laughed it off at first. |
| 4 | 12,99 | 16,84 | 3,85 | I have a dog, I cook almost every day, and I live near a busy road. |
| 5 | 16,84 | 18,43 | 1,59 | I just figured that was normal. |
| 6 | 18,43 | 20,30 | 1,87 | **But then I started noticing it.** ← interrupt |
| 7 | 20,30 | 22,39 | 2,09 | Dust coming back a day after I cleaned. |
| 8 | 22,39 | 24,50 | 2,11 | My bedroom feeling stuffy in the morning. |
| 9 | 24,50 | 29,92 | 5,42 | And every time sunlight came through the window, I could literally see particles floating through the room. |
| 10 | 29,92 | 35,63 | 5,71 | So, I asked my doctor friend about it and she recommended this purifier from Coway. ← **révélation à 31,08** |
| 11 | 35,63 | 41,98 | 6,35 | It uses a true HEPA filtration system… allergens that you normally can't even see. |
| 12 | 41,98 | 46,93 | 4,95 | It monitors the air and changes the fan speed automatically depending on what it detects. |
| 13 | 46,93 | 49,56 | 2,63 | And it's quiet enough that I keep it running while I sleep. |
| 14 | 49,56 | 53,02 | 3,46 | Now it's one of those things in my house I barely think about. |
| 15 | 53,02 | 55,44 | 2,42 | **Until I see what the filter has collected.** ← payoff |
| 16 | 55,44 | 61,47 | 6,03 | So, if you've been thinking about getting an air purifier, you can check out the Coway Airmega below. |

Pour la **Version B** : soustraire 6,50 s à toutes les valeurs à partir de la ligne 2, puis ajouter les 6,22 s du
hook 2 en tête → décalage global de **−0,28 s** par rapport à la version A.

## Ce que ça impose au montage

61 s à ~1,8 s de plan moyen = **environ 33 à 35 plans**. C'est le vrai périmètre de production : à budgétiser
avant de lancer les générations.
