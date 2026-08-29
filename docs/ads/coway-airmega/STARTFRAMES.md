# START FRAMES — 28 images

Chaque prompt = **corps ci‑dessous + `[CAM]` + `[REAL]` + `[SKIN]` si visage/mains**, negative = `[NEG]`.
Blocs dans `REALISME.md` §Les blocs fixes. Kit matière dans `BIBLE.md` §1.

> ⚠️ **Correction de format.** Les **plates de décor** se génèrent en **3:2 horizontal** : une plate est une
> référence, elle doit montrer toute la pièce. Voir `GENERATION.md`.
> Les **start frames** restent en **9:16, action dans la bande centrale 4:5** (les tiers haut et bas seront
> rognés au montage) — et s'obtiennent **par recadrage et extension verticale de la plate**, pas par nouvelle
> génération. C'est ce qui fait sortir les 28 start frames du même jeu de 5 plates.

Convention : `PL-*` = plate de décor · `REF-A` = Maya · `REF-B` = Nora.

---

## A. Les 10 plates de décor

À générer **avant tout le reste**, vides de personnages. Ensuite on **édite** ces plates : on ne re‑génère jamais
une pièce.

**PL-CUISINE** — *ne pas générer.* Elle existe : c'est le décor des deux photos de référence. L'extraire, et
l'élargir en outpainting si un plan large est nécessaire.

**PL-SALON** — la plate mère, tout le reste en dérive
```
A lived-in American suburban living room, late morning, empty of people.
Dark espresso hardwood floor, warm off-white walls. A three-seat oatmeal linen sofa against the
left wall, one cushion pushed into the corner and a cream wool throw half-fallen off the arm
onto the floor. A dark walnut console table against the right wall, a framed print above it
hanging very slightly crooked. A large fiddle-leaf fig in a terracotta pot in the right
foreground, one lower leaf browned at the tip. A low walnut coffee table on a jute rug with a
used ceramic mug and two books, one of them face-down and open. A lamp cable running across the
skirting board instead of behind it.
A tall window in the back wall, white-painted wood frame, thin unlined linen curtains pushed to
one side. Exposed for the room, so the window clips to pure white with no detail outside;
the corner behind the sofa falls to near-black. A faint green cast from the garden bounces onto
the left wall.
```

**PL-SALON-VOILE** *(édition de PL-SALON — bloc 1, 0 → 10,97 s)*
> `Warmer, lower contrast. A slight atmospheric haze hangs in the light coming through the window — the air itself is faintly milky. Morning, sun low and from the left.`

**PL-SALON-FROID** *(édition — bloc 3, 18,43 → 24,50 s)*
> `Overcast daylight only, no direct sun. Colder and flatter, desaturated, shadows leaning cyan, blacks slightly lifted. The room feels grey.`

**PL-SALON-RAYON** *(édition — 24,50 → 29,92 s, le plan héros)*
> `The curtains are now half-drawn and a single hard shaft of low afternoon sun cuts diagonally across the room and lands on the dark floor. Everything outside the beam falls to deep shadow. Exposed for the beam. Maximum contrast in the film.`

**PL-SALON-DORE** *(édition — bloc 7, 49,56 s → fin)*
> `Late afternoon, warm golden light from the left, soft and full. Clean crisp air, no haze. Saturation back to normal.`

**PL-ENTREE**
```
A home entryway, empty of people. Dark espresso hardwood floor, a white front door with a
frosted glass panel standing half open, warm afternoon light spilling in from outside and
clipping to white in the doorway. A matte black hook rail with two coats hung unevenly, one
sleeve caught behind the other. A narrow runner rug pushed slightly askew by the door swing.
A console with keys dropped loose and a small pile of mail that isn't square. The hallway behind
falls into soft shadow.
```

**PL-CHAMBRE-AMIS** — *volontairement plus froide et plus plate que le reste de la maison*
```
A small guest bedroom, empty of people, early morning. White iron bed frame, white bedding
pulled back on one side only, a beige waffle throw crumpled at the foot. A small north-facing
window with a sheer curtain — flat, cool, diffuse light, no direct sun anywhere in the room.
A nightstand with a half-drunk glass of water and a box of tissues with one pulled out.
Bare walls. Low contrast, slightly grey. Dark espresso hardwood floor.
```

**PL-CHAMBRE-JOUR** *(plan 16)*
```
A main bedroom, empty of people, very early morning, heavy linen curtains drawn closed.
Navy bedding thrown back. A walnut nightstand with a book face-down and a small lamp, switched
off. Dark espresso hardwood floor. Almost no light — only a thin hard line of daylight escaping
at the edge of the curtains and falling across the floor. Very low contrast, deep shadow,
visible noise in the blacks. The darkest image in the film.
```

**PL-CHAMBRE-NUIT** *(plan 28)*
```
The same main bedroom at night. No lamp on. The only light source is a small indicator glow near
the floor, throwing a soft low pool of light onto the dark boards and the bottom of the bed.
Everything above knee height falls to blue-black. Heavy noise in the shadows, as a phone camera
would produce at night. No moonlight, no window light.
```

---

## B. Start frames — VERSION A

### BLOC 1 · HOOK + SETUP

**SF‑01** · plan 01 · 1,60 s · *poussière dans le rayon*
> Base : PL‑SALON‑RAYON, recadré très serré. **Le plan que l'IA rate le plus — relire `REALISME.md` §Le cas particulier.**
```
Extreme close-up into a hard shaft of afternoon sunlight crossing a dim room. Tiny specks of
household dust drifting through the beam: small, sparse, irregular, most of them out of focus
and barely more than white pinpricks. Only a few dozen in frame. They are visible solely because
the background behind the beam is in deep shadow — where the beam meets the lit floor at the
bottom of frame, they disappear. The beam has a hard edge. Exposed for the beam, everything
outside it near-black. No glow, no halo, no golden orbs, no sparkle.
```

**SF‑02** · plan 02 · 1,80 s · *Maya de dos, salon matin*
> Base : PL‑SALON‑VOILE + REF‑A look A
```
A woman standing in her living room in the morning, seen from behind and slightly to the side —
the back of her head, her shoulders, and one arm raised as she reaches to rub the back of her
neck mid-movement. Dark blonde hair in a low bun with loose strands escaping. Washed charcoal
grey sweatshirt, light blue jeans, weight on her left leg, looking toward the window and not at
the camera. The window in front of her clips to pure white; her face-side is in shadow and the
edge of her shoulder is over-lit. A faint milky haze in the light.
FRAMING: she is off-centre to the left and cut by the left edge of frame, with too much headroom.
```

**SF‑04** · plan 04 · 1,85 s · *l'arrivée*
> Base : PL‑ENTREE + REF‑B (silhouette)
```
A canvas duffel bag on the entryway floor where it has just been set down, strap still folded
over on itself. Behind it, a woman stepping through the half-open front door, backlit and
completely in silhouette against the blown-out white doorway — no facial detail at all, only the
shape of long loose hair. The hallway floor in the foreground is in deep shadow.
FRAMING: low, close to the floor, the door frame cutting into the right edge.
```

**SF‑05** · plan 05 · 1,70 s · *Nora au réveil*
> Base : PL‑CHAMBRE‑AMIS + REF‑B — **ses cheveux longs et lâchés doivent être lisibles immédiatement**
```
A young woman sitting on the edge of a guest bed in the morning, a beige waffle throw pulled
around her shoulders, long loose wavy dark blonde hair falling forward and unbrushed. Shoulders
rounded, elbows on her knees, head tipped slightly down, looking at nothing. Faint shadows under
her eyes, slight redness around the nostrils. Flat cool diffuse light from the small window on
the left, no direct sun anywhere. The unmade bedding behind her is pushed back on one side only.
FRAMING: framed from the chin down to the knees, off-centre right, the bed frame cutting the
left edge.
```

**SF‑06** · plan 06 · 1,40 s · *le mouchoir*
> Base : PL‑CHAMBRE‑AMIS + REF‑B
```
Close-up of a young woman's hand holding a crumpled tissue to her nose, the other hand pinching
the bridge of her nose, eyes closed. The tissue is genuinely crumpled, not folded. Redness around
her nostrils and on the skin of her fingertips. Flat cool morning light from the left, the right
side of her face falling into soft shadow. The blurred but still readable guest bedroom behind.
FRAMING: tight, slightly low, the top of her head cropped off.
```

### BLOC 2 · LE DÉNI

**SF‑08** · plan 08 · 2,02 s · *le café, le rire*
> Base : PL‑CUISINE (extraite de la référence) + REF‑A look A
```
A woman in her kitchen mid-laugh, caught between two words, one hand lifted in a small
dismissive wave, the other tilting a kettle over a cream ceramic mug on the counter. She is
looking off to the right, not at the camera. Dark blonde hair in a low bun. Washed charcoal grey
sweatshirt. White shaker cabinets with matte black bar handles, white subway tile, stainless
range. The window above the sink clips to pure white and throws a hard rim onto her left cheek
while the right side of her face sits in flat shadow. A knife block, a folded tea towel hanging
unevenly over the oven handle, and an open cereal box left on the counter.
FRAMING: she is on the left third, the fridge cutting into the right edge, slight tilt.
```

**SF‑10** · plan 10 · 1,30 s · *la cuisson*
> Base : PL‑CUISINE
```
A pan sizzling on a stainless gas range, thin smoke and steam rising unevenly toward the hood,
oil spitting. Grease marks on the stainless splashback that nobody has wiped. Exposed for the
pan, so the window light behind blows out completely. Warm cast from the flame on the underside
of the hood.
FRAMING: close, slightly above, the pan handle running out of the left edge of frame.
```

**SF‑11** · plan 11 · 1,24 s · *la route*
> Base : PL‑SALON‑VOILE — **la même fenêtre que le rayon du plan 18**
```
Looking out through the living room window at dusk onto a suburban road, cars passing.
Exposed for the interior, so the street outside is blown out and washed. The glass is not clean:
faint smears and a few specks of dust on it, and a soft double reflection of the dark room over
the view. The white-painted window frame is in the foreground, slightly out of focus.
FRAMING: shot from a step back, the curtain edge intruding on the left third.
```

**SF‑12** · plan 12 · 1,59 s · *le haussement d'épaules*
> Base : PL‑SALON‑VOILE + REF‑A look A
```
A wide shot of the living room. A woman mid-motion, pushing the window closed with one hand
while already turning away toward the sofa, her body twisted between the two actions.
She is small in the frame and her face is not in focus. The cream throw is half off the sofa arm,
a mug on the coffee table, the framed print slightly crooked. Late afternoon, warm, dusty light.
FRAMING: very wide, camera at hip height, the fiddle-leaf fig blocking part of the left
foreground, the ceiling taking up too much of the top of the frame.
```

### BLOC 3 · INTERRUPT + PREUVE

**SF‑13** · plan 13 · 1,87 s · ⚡ *l'interrupt* — **visage net, 1 des 3 du film**
> Base : PL‑SALON‑FROID + REF‑A look A
```
A woman standing still in her living room, her head turned partway as her eyes move to something
off-frame — caught in the instant before an expression settles, neither neutral nor concerned.
Lips slightly parted. Dark blonde hair in a low bun with strands loose at the temple.
Flat overcast daylight only, no direct sun, coming from a window off to the left. Colder and
greyer than every shot before it. One side of her jaw falls into unlifted shadow.
Fine lines at the outer eyes and between the brows visible. Skin texture holding at 100%.
FRAMING: chest up, off-centre right, the doorway edge cutting the left of frame, very slight tilt.
```

**SF‑16** · plan 16 · 2,11 s · *la chambre étouffante*
> Base : PL‑CHAMBRE‑JOUR + REF‑A look C
```
A very dark bedroom before dawn. A woman sitting up on the edge of the bed, one hand flat on her
chest, the other pushing the duvet aside — mid-movement, about to stand. Hair loose and slept-on.
Navy sleep tee. The only light is a thin hard line escaping at the edge of the drawn curtains,
falling across the floor and catching one side of her arm. Her face is barely readable.
Heavy noise in the shadows. Almost monochrome.
FRAMING: from across the room, low, the corner of the doorway in the foreground on the right.
```

**SF‑17** · plan 17 · 1,37 s · *le rideau*
> Base : PL‑SALON‑RAYON
```
A hand gripping the edge of a thin linen curtain and pulling it aside, caught mid-pull with the
fabric still in motion and folding. A hard blade of low sun cuts into the dim room behind the
hand and lands on the dark floorboards. The hand is over-exposed on the lit side and the room
behind falls to near-black. Dust immediately visible in the beam — tiny, sparse, mostly
out of focus.
FRAMING: close on the hand and the curtain, the beam running diagonally out of the bottom-right
corner.
```

**SF‑18** · plan 18 · 2,59 s · 🔑 *le plan héros*
> Base : PL‑SALON‑RAYON
```
A single hard shaft of low afternoon sunlight cutting diagonally across a dim living room and
landing on dark hardwood. Household dust drifting inside the beam: tiny irregular specks, sparse,
most of them out of focus, visible only where the beam crosses deep shadow. Where the beam
reaches the lit floor they vanish. Exposed for the beam, so the sofa and walls around it fall to
near-black and hold visible noise. The edge of the beam is hard, not diffused.
No glow, no halo, no orbs, no god rays, no sparkle.
FRAMING: wide, from floor level, the corner of the coffee table intruding at the bottom-left.
```

**SF‑19** · plan 19 · 1,46 s · *son visage dans le rayon* — **visage net, 2 des 3**
> Base : PL‑SALON‑RAYON + REF‑A look A
```
A woman's face lit only by the hard shaft of sunlight crossing the room, her eyes following
something drifting in the air above her — looking up and to the left, not at the camera.
Half her face is in the beam and blown slightly hot; the other half falls into deep shadow with
no fill at all. Freckles and fine lines visible in the lit half. Dust specks passing in front of
her, small and out of focus. Lips closed, no expression settled.
FRAMING: close, off-centre, the top of her head cropped by the frame edge.
```

### BLOC 4 · RÉVÉLATION

**SF‑21** · plan 21 · 1,92 s · 🔑 *LA RÉVÉLATION* — composite produit
> Base : PL‑SALON (neutre, air net) + `airmega_34.png`
```
Place this exact air purifier, completely unchanged, on the dark hardwood floor to the right of
the sofa and against the wall, about a metre from the window. Keep its proportions, front ring,
top control panel, button layout and the COWAY logo exactly as in the reference image.
Shot from a low angle, close to the floor, with the blurred terracotta pot of the fiddle-leaf fig
filling the left foreground and out of focus.
The room's daylight falls on it from the window side; the opposite side of the casing sits in
shadow. A soft contact shadow where it meets the floor, and a faint reflection of the dark
floorboards on the lower part of its white casing. The white plastic picks up the room's slightly
green cast. Clean crisp air now, no haze.
FRAMING: the product is off-centre right, the sofa arm cutting the top-right of frame.
```
> Le tell d'un composite raté : l'objet **flotte**. Ombre de contact, rebond du sol sur le bas du boîtier,
> dominante de la pièce sur le blanc. Les trois, sinon on le voit.

**SF‑22** · plan 22 · 2,63 s · *le salon habité*
> Base : PL‑SALON + `airmega_34.png` + REF‑A look B
```
A wide eye-level shot of the living room with the air purifier in its place on the floor beside
the sofa, unchanged from the reference. A woman in a cream knit sweater walking out of frame to
the left, caught mid-step with one foot off the ground and slightly motion-blurred. She is small
in the frame and her face is not readable. The mug and books are still on the coffee table.
Neutral even daylight, clean air.
FRAMING: wide, slightly off-axis, the doorway cutting the right edge.
```

### BLOC 5 · MÉCANISME

**SF‑24** · plan 24 · 1,93 s · *macro du média filtrant*
```
Extreme macro of the white pleated media of a HEPA filter, raking light from the left picking out
the edge of each fold and leaving the valleys dark. The pleats are not perfectly even. A little
grey dust already caught along the top edges. Shallow band of focus across the middle, the pleats
at the edges of frame falling out of focus.
FRAMING: filled edge to edge, slightly tilted, no product visible.
```

**SF‑26** · plan 26 · 2,22 s · *la fumée qui dérive*
> Base : PL‑SALON + `airmega_34.png`, cuisine visible au fond
```
An open-plan view from the living room toward the kitchen, the air purifier in its place on the
floor in the right foreground, unchanged from the reference. Thin cooking smoke drifting from the
kitchen into the room, catching the daylight, uneven and wispy — not a plume. The kitchen window
behind clips to white. Contact shadow under the product, floor bounce on its lower casing.
FRAMING: eye level, the product large in the right foreground and slightly cut by the frame edge,
the kitchen small in the background.
```

**SF‑27** · plan 27 · 2,73 s · *le bandeau de commandes*
> Base : `airmega_front.png`, crop serré — ⚠️ **le grand anneau frontal ne s'allume pas**
```
Extreme close-up of the top control panel of this exact air purifier, unchanged: the power button,
the mode and fan controls, and the small round air quality indicator light to the right.
Shot from just above, at a slight angle. Soft directional daylight from the left grazing across
the plastic, showing a faint film of household dust settled on the top surface and one small
fingerprint near the power button. The plastic is matte, not glossy.
FRAMING: the panel running diagonally across frame, cut at both edges.
```

### BLOC 6 · INTÉGRATION + PAYOFF

**SF‑28** · plan 28 · 2,63 s · *la nuit*
> Base : PL‑CHAMBRE‑NUIT + `airmega_34.png`
```
A dark bedroom at night. The air purifier standing on the floor at the foot of the bed, unchanged
from the reference, its small indicator light the only source in the room — a soft low pool of
light on the dark boards and the bottom of the duvet. A sleeping figure barely readable under the
covers, only the shape of a shoulder. Everything above knee height falls to blue-black.
Heavy shadow noise, as a phone camera produces at night. No moonlight, no window light,
no other lamp.
FRAMING: from the doorway, low, the door frame dark in the left foreground.
```

**SF‑29** · plan 29 · 1,14 s · *le café du matin*
> Base : PL‑CUISINE + `airmega_34.png` (arrière‑plan) + REF‑A look B
```
A woman's hands wrapping around the cream ceramic mug on the kitchen counter, steam rising.
Her body is cut off by the top of frame — no face. In the background, out of focus but clearly
readable, the air purifier standing on the floor by the wall, unchanged from the reference.
Morning light from the window above the sink, blown out. Crumbs on the counter.
FRAMING: close on the hands, the product small and off-centre in the background.
```

**SF‑30** · plan 30 · 1,15 s · *le chien*
> Base : PL‑SALON‑DORE + `airmega_34.png` + le chien
```
A cream-gold long-coated retriever mix asleep on the oatmeal linen sofa, chin flat on the cushion,
one paw hanging off the edge. Loose fur visible on the cushion around him. The air purifier stands
on the floor at the right edge of frame, partly cut by the frame, unchanged from the reference.
Warm late afternoon light from the left.
FRAMING: the dog fills the left two thirds, the product cropped at the right edge.
```

**SF‑31** · plan 31 · 1,17 s · *quelqu'un traverse*
> Base : PL‑SALON‑DORE + `airmega_34.png`
```
The air purifier sharp and still in the foreground on the floor, unchanged from the reference.
Behind it, a person crossing the room mid-stride, cut off at the shoulders by the top of frame and
motion-blurred — dark neutral clothing, no face, out of focus. Warm late afternoon light.
FRAMING: the product low and off-centre left, the figure passing through the right of frame.
```

### BLOC 7 · CTA

**SF‑34** · plan 34 · 2,16 s · *beauty shot*
> Base : PL‑SALON‑DORE + `airmega_34.png`
```
The air purifier in its place on the floor beside the sofa, unchanged from the reference, in a
calm tidy living room in warm late afternoon light. Soft contact shadow, floor bounce on the lower
casing, the warm cast of the room on its white plastic. Clean crisp air. The cream throw is
folded now — the only thing in the house that has been put back in place.
FRAMING: eye level, the product on the right third, the sofa running out of the left edge.
```
> Le plaid enfin plié est le seul indice de résolution dans le décor. Détail invisible et lisible à la fois.

**SF‑35** · plan 35 · 1,80 s · *elle s'assoit* — **visage net, 3 des 3**
> Base : PL‑SALON‑DORE + `airmega_34.png` + REF‑A look B
```
A woman sitting down on the linen sofa, caught in the half-second after her weight lands — still
settling, exhaling, one hand on the cushion beside her. Cream knit sweater. She is looking down
and away, not at the camera. Warm late afternoon light from the left across her face, the far
side in soft shadow. The air purifier visible on the floor at the edge of frame, unchanged.
Skin texture, freckles and fine lines holding at 100%.
FRAMING: from across the room, slightly low, off-centre, the fiddle-leaf fig soft in the
foreground on the right.
```

---

## C. Start frames — VERSION B (hook 2)

**SF‑B02** · plan B02 · 1,55 s · *poussière, tension*
> Base : PL‑SALON‑RAYON, plus contrasté que SF‑01
```
The same hard shaft of sunlight, tighter and more contrasted, dust drifting faster through it.
Tiny sparse irregular specks, mostly out of focus, only visible against the deep shadow behind.
Exposed for the beam, everything else black. No glow, no orbs.
FRAMING: tighter than SF-01, the beam running corner to corner.
```

**SF‑B03** · plan B03 · **0,15 s** · ⚡ *le glimpse* — **doit rester non identifiable**
> Base : `airmega_34.png` + fenêtre à contre‑jour
```
The silhouette of this air purifier against a window blown out to pure white, heavily backlit and
thrown out of focus. Only a soft dark shape with a hint of a rounded front — no logo, no control
panel, no readable detail. Exposed for the window, so the object is almost pure black.
FRAMING: the shape off-centre and partly cut by the bottom of frame.
```
> Si on reconnaît l'appareil, le plan est raté : le brief interdit la révélation dans le hook. Tester en
> montrant l'image 4 frames à quelqu'un — s'il peut dire ce que c'est, on recommence.

---

## D. Ordre de production

1. **PL‑CUISINE** — extraite de la référence, pas générée.
2. **PL‑SALON**, puis ses **4 variantes de lumière par édition**. Ne jamais re‑générer la pièce.
3. **PL‑ENTREE**, **PL‑CHAMBRE‑AMIS**, **PL‑CHAMBRE‑JOUR**, **PL‑CHAMBRE‑NUIT**.
4. **Détourage produit** : `airmega_front.png` et `airmega_34.png`.
5. **Les 11 composites produit d'une traite**, même PNG source, contrôle logo/bandeau sur chacun.
6. Les start frames avec personnages, par édition des plates + références.
7. Passage au test de validation en 7 points (`REALISME.md`) sur **chaque** image avant de lancer Kling.

Une image qui échoue au test se refait. Une image qui passe le test mais qu'on n'aurait pas crue dans un fil
se refait aussi — c'est le seul critère qui compte.
