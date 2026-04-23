export interface Project {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: 'brand' | 'web' | 'experience' | 'motion' | 'film';
  tags: string[];
  summary: string;
  hero: {
    gradient: [string, string, string];
    emoji: string;
  };
  brief: string;
  approach: string;
  deliverables: string[];
  results: { label: string; value: string }[];
  team: string[];
  awards?: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'aurora-rebrand',
    title: 'Aurora — Rebranding a polar science institute',
    client: 'Aurora Institute',
    year: 2026,
    category: 'brand',
    tags: ['Brand identity', 'Editorial system', 'Motion'],
    summary:
      'A complete rebrand for a leading polar research institute — from wordmark to digital ecosystem.',
    hero: {
      gradient: ['#0a0a0a', '#1e3a5f', '#ff5e2b'],
      emoji: '❄︎',
    },
    brief:
      "Aurora Institute's visual identity no longer reflected the scale and scientific rigour of their Antarctic expeditions. They needed a system that could scale from lab equipment to peer-reviewed publications to a new public-facing platform.",
    approach:
      'We started from the cartography of polar ice flows — translating their geometric language into a custom variable typeface and an adaptive colour system that shifts with atmospheric conditions. The logotype, built as a single continuous stroke, references the flight path of migrating birds.',
    deliverables: [
      'Visual identity system (36 pages)',
      'Custom variable typeface (Aurora Display)',
      'Editorial grid + 12 publication templates',
      'Motion language (32 animated primitives)',
      'Website redesign (120 pages)',
      'Environmental graphics (12 research stations)',
    ],
    results: [
      { label: 'Research papers downloaded in Y1', value: '+340%' },
      { label: 'Donor engagement', value: '+2.4×' },
      { label: 'Awards received', value: '4' },
    ],
    team: ['Directed by Louise Varga', 'Type design — Oscar Henley', 'Motion — Studio Limen'],
    awards: ['Awwwards SOTY nomination', "D&AD Wood Pencil — Brand Identity"],
    featured: true,
  },
  {
    slug: 'meridian-launch',
    title: 'Meridian — Launching an AI navigation company',
    client: 'Meridian Labs',
    year: 2025,
    category: 'web',
    tags: ['Launch campaign', 'Web', '3D'],
    summary:
      "Meridian's Series A launch — a product site that doubles as the proof of their capabilities.",
    hero: {
      gradient: ['#0a0a0a', '#2c1f4f', '#ff5e2b'],
      emoji: '◐',
    },
    brief:
      'Meridian had six weeks to launch before their Series A press cycle. We had to condense their technical promise (real-time autonomous routing at city scale) into a site that would land with investors, partners and recruits simultaneously.',
    approach:
      'An interactive map hero became the single focal point — visitors could click any European city and watch Meridian plot optimal routes in real time. Case studies ran as scrollable simulations. No stock photography, no generic tech aesthetic: every asset shipped came directly from their production data.',
    deliverables: [
      'Brand refinement (typography + palette)',
      'Launch website (14 pages)',
      'Interactive city simulator',
      'Press kit + pitch deck visual system',
      'Social launch assets (50 variants)',
    ],
    results: [
      { label: 'Launch-week traffic', value: '82 k visits' },
      { label: 'Demo sign-ups', value: '+1,240 in 7 days' },
      { label: 'Series A close', value: '$18M' },
    ],
    team: ['Directed by Noah Chen', 'Simulation — Alba Ferreira', 'Web — Studio Limen'],
    featured: true,
  },
  {
    slug: 'solstice-festival',
    title: 'Solstice — Identity for a cliff-side music festival',
    client: 'Solstice Festival',
    year: 2025,
    category: 'experience',
    tags: ['Festival', 'Identity', 'Wayfinding'],
    summary:
      'Three days of electronic music on the cliffs of Etretat — a system designed to live on salt air.',
    hero: {
      gradient: ['#0a0a0a', '#3a1f4f', '#ff8a64'],
      emoji: '◎',
    },
    brief:
      'A new festival in its first year needed to feel both rooted in place (the chalk cliffs of Normandy) and open to a global audience. The system had to work on a 40-metre stage backdrop and on a mobile line-up poster.',
    approach:
      'The identity system uses a single primary gesture — a horizon line — drawn in twelve different weights depending on the moment of the day it represents. Line-up announcements unfold as sunrises.',
    deliverables: [
      'Brand identity + visual system',
      'Wayfinding (site-wide, 7 km path)',
      'Line-up posters (3 waves)',
      'Stage visuals (4 stages)',
      'Mobile app UI (iOS + Android)',
      'Merchandise capsule (12 pieces)',
    ],
    results: [
      { label: 'Sold-out tickets', value: '28,000 in 11 days' },
      { label: 'Press coverage', value: '47 publications' },
      { label: 'IG content tagged', value: '12.4 k posts' },
    ],
    team: ['Directed by Louise Varga', 'Wayfinding — Matt Osuji', 'Merch — Studio Limen × Maison Cilo'],
    awards: ['Awwwards Developer Award', 'Brand New Notable 2026'],
    featured: true,
  },
  {
    slug: 'holdfast-film',
    title: 'Holdfast — Short film for a fourth-generation sail-maker',
    client: 'Holdfast Sailmakers',
    year: 2025,
    category: 'film',
    tags: ['Documentary', 'Brand film'],
    summary:
      'A six-minute documentary following the last hand-sewn sail made in the atelier before automation.',
    hero: {
      gradient: ['#0a0a0a', '#1e3a1f', '#f5f3ee'],
      emoji: '◇',
    },
    brief:
      'Holdfast was sunsetting their hand-sewing atelier after 127 years — replacing it with automated stitching that preserves quality but not process. They wanted a film that would honour the craft and become part of the brand archive.',
    approach:
      'We moved into the atelier for eleven days. No voiceover, no soundtrack beyond the ambient sounds of canvas, needles, and Atlantic wind. The film became the opening piece of their new brand strategy.',
    deliverables: [
      'Short film (6 min 20 sec)',
      'Cut-downs (30 sec, 60 sec, 90 sec)',
      'Editorial photo book (72 pages)',
      'Microsite (single long-scroll)',
    ],
    results: [
      { label: 'Film festival selections', value: '7' },
      { label: 'Vimeo Staff Pick', value: 'yes' },
      { label: 'Retail conversion uplift', value: '+38%' },
    ],
    team: ['Directed + shot by Noah Chen', 'Edited by Alba Ferreira', 'Music licence — Nils Frahm'],
    awards: ['Vimeo Staff Pick 2025', 'Cannes Young Lions Shortlist — Film'],
    featured: false,
  },
  {
    slug: 'orbit-product',
    title: 'Orbit — Product identity for a smart-home sleep device',
    client: 'Orbit Sleep',
    year: 2024,
    category: 'brand',
    tags: ['Product brand', 'Packaging', 'UI'],
    summary:
      'Everything a first-time sleep tech buyer sees — from the Meta ad to the moment they unbox and pair.',
    hero: {
      gradient: ['#0a0a0a', '#1e1e3a', '#ff5e2b'],
      emoji: '◌',
    },
    brief:
      'Orbit needed their D2C launch to feel like a premium consumer electronics brand, not a startup wearable. They had a strong product engineer team — and zero brand system.',
    approach:
      'A restrained palette (ink, paper, one signature orange), a custom illustration set that references REM sleep patterns, and a product UI built around a single recurring motif — the slow breath. Packaging opens like a book.',
    deliverables: [
      'Complete visual identity',
      'Packaging system (3 SKUs)',
      'iOS + Android app UI',
      'Launch website',
      'Retail POS materials',
    ],
    results: [
      { label: 'First 30 days revenue', value: '$1.2M' },
      { label: 'App rating (iOS)', value: '4.8 / 5' },
      { label: 'D2C repeat purchase rate', value: '24%' },
    ],
    team: ['Directed by Alba Ferreira', 'Industrial liaison — Studio Prisma', 'Motion — Studio Limen'],
    featured: false,
  },
  {
    slug: 'vault-microsite',
    title: 'Vault — An experimental archive for a private collector',
    client: 'Private',
    year: 2024,
    category: 'experience',
    tags: ['WebGL', 'Archive', 'Private'],
    summary:
      'A private microsite cataloguing 40 years of rare photography — accessible only by invitation.',
    hero: {
      gradient: ['#0a0a0a', '#0a0a0a', '#ff5e2b'],
      emoji: '◈',
    },
    brief:
      "A private collector wanted to catalogue their photography archive in a format they could share with a small circle of curators. The constraints: no images could be scraped, no search had to feel conventional, and the piece had to hold together for at least a decade.",
    approach:
      'We built a three-dimensional vault in WebGL — each photograph represented as a floating object in an infinite dark room. Search works spatially: you pull threads of metadata, and the relevant images drift toward you. Viewing a photograph requires passing a subtle hold-to-reveal gesture.',
    deliverables: [
      'Bespoke archive application (WebGL)',
      'Metadata ontology (40 years of notes)',
      'Viewer authentication system',
      'Documentation for future curators',
    ],
    results: [
      { label: 'Images catalogued', value: '2,314' },
      { label: 'Authorised viewers', value: '27' },
      { label: 'Time-on-site average', value: '42 min' },
    ],
    team: ['Directed by Noah Chen', 'WebGL — Studio Limen core', 'Ontology — Dr. Irene Mulder'],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
