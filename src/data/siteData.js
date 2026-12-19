export const AFFILIATE_TOOLTIP_TEXT =
  'some links on this website is Affiliate links. we may earn a commission at no extra cost to you. Our content remains independent and research based';

export const STUDIO_INFO = {
  name: 'FormaStudio',
  tagline: 'GRAPHIC DESIGN STUDIO',
  email: 'hello@formastudio.design',
  phone: '+91 98765 43210',
  phoneHref: '+919876543210',
  location: 'Jaipur & Mumbai, India · Serving Worldwide',
  hours: 'Mon – Fri · 10:00 AM – 7:00 PM IST',
  copyrightYear: 2026,
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'blogs', label: 'Blogs', path: '/blogs' },
  { id: 'affiliate', label: 'Affiliate', isAffiliate: true },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const GRAPHIC_SERVICES = [
  {
    id: 'brand-identity',
    slug: 'brand-identity-logo-design',
    icon: 'Palette',
    tag: 'Most Popular',
    idealFor: 'Startups, D2C brands & rebrands',
    title: 'Brand Identity & Logo Design',
    description:
      'Distinctive logos, geometric monograms, curated color systems, and cohesive visual identity guidelines engineered for instant recognition across print and digital surfaces.',
    longDescription:
      'Your brand identity is the very first visual impression a customer remembers. We start from research and pencil thumbnails, refine grid-constructed vector symbols, test legibility from tiny 16px avatars up to large storefront signage, and wrap everything inside a clear brand book so your team stays visually consistent everywhere.',
    deliverables: [
      'Primary logo, stacked lockup, submark & monogram',
      'Color system in CMYK, RGB, HEX & Pantone (PMS)',
      'Primary & secondary typography pairing rules',
      'Clear-space grid, misuse examples & logo usage PDF',
      'Editable AI, EPS, SVG, PDF & transparent PNG masters',
    ],
    specs: [
      '100% original vector construction on optical grid',
      'Light, dark & single-color print variations included',
      'Full commercial usage rights upon completion',
    ],
    steps: [
      'Creative questionnaire, audience positioning & visual moodboard',
      'Multiple distinct logo directions presented in real-world mockups',
      'Focused refinement rounds covering spacing, kerning & color balance',
      'Organized master archive handoff with brand guidelines book',
    ],
    turnaround: '7–10 business days',
    coverImage: '/images/work-branding.jpg',
  },
  {
    id: 'packaging',
    slug: 'packaging-label-design',
    icon: 'Package',
    tag: 'Shelf Impact',
    idealFor: 'Skincare, food, beverage & retail',
    title: 'Packaging & Label Design',
    description:
      'Tactile retail packaging, folding cartons, bottle & pouch labels, and press-ready dielines designed to turn first glances into confident purchases.',
    longDescription:
      'Great packaging balances storytelling, regulatory readability, and shelf presence. Working directly with your box or label manufacturer’s dieline template, we lay out every panel with sharp hierarchy, barcode placement, finish callouts (foil, emboss, matte lamination, spot UV), and realistic 3D studio mockups so you can approve every detail before pressing print.',
    deliverables: [
      'Custom folding box, pouch, jar or bottle label artwork',
      'Accurate dieline alignment with 3 mm bleed & safe margins',
      'Foil stamping, embossing & spot UV finish separation layers',
      'Ingredient, nutrition & barcode layout compliance',
      'High-resolution 3D studio approval mockups',
    ],
    specs: [
      'CMYK + optional Pantone spot ink layer setup',
      'Outlined fonts & 300 DPI linked assets for press safety',
      'Manufacturer-ready PDF/X-4 production exports',
    ],
    steps: [
      'Structural dieline review, SKU list & shelf competitor study',
      'Hero SKU visual concept & label hierarchy presentation',
      'Variant rollout across flavors, sizes or product lines',
      'Final print pre-flight verification & printer handoff files',
    ],
    turnaround: '6–12 business days',
    customArt: 'packaging',
  },
  {
    id: 'print-editorial',
    slug: 'print-editorial-design',
    icon: 'BookOpen',
    tag: 'Print Precision',
    idealFor: 'Publishers, corporates & architects',
    title: 'Print & Editorial Design',
    description:
      'Crisp brochures, company profiles, magazines, annual reports, catalogs, menus, and luxury stationery built with Swiss-grid typographic discipline.',
    longDescription:
      'Print rewards patience and craft. From heavy cotton business cards to 100-page catalogs, we structure multi-page grids that guide the reader’s eye effortlessly across headlines, pull quotes, photography, and data tables—accounting for binding gutter allowances, paper weight, ink coverage, and finishing options.',
    deliverables: [
      'Business cards, letterheads, envelopes & pocket folders',
      'Tri-fold & bi-fold promotional brochures',
      'Multi-page catalogs, lookbooks & company profiles',
      'Restaurant menus, annual reports & print pitch decks',
      'Pre-press checked CMYK PDFs with crop & bleed marks',
    ],
    specs: [
      'Master baseline grids crafted in Adobe InDesign',
      'Correct spine calculation & binding gutter safety',
      'Digital-share compressed PDF + print-ready PDF pair',
    ],
    steps: [
      'Content audit, pagination plan & grid direction approval',
      'Sample cover and interior spread layout review',
      'Full document typesetting, proofing & image retouching',
      'Pre-flight press packaging with linked assets & fonts',
    ],
    turnaround: '5–9 business days',
    coverImage: '/images/work-print.jpg',
  },
  {
    id: 'social-creatives',
    slug: 'social-media-ad-creatives',
    icon: 'LayoutGrid',
    tag: 'High Engagement',
    idealFor: 'Brands, creators & marketing teams',
    title: 'Social Media & Ad Creatives',
    description:
      'Scroll-stopping campaign graphics, Instagram carousels, YouTube thumbnails, story templates, and static paid ad sets tailored to your visual voice.',
    longDescription:
      'Consistent visuals make people recognize your posts before reading your handle. We build cohesive graphic templates and custom campaign visuals designed for instant readability on small phone screens—strong type contrast, clean focal points, and reusable master layouts your team can update effortlessly.',
    deliverables: [
      'Cohesive Instagram carousel decks & announcement graphics',
      'Static performance ad sets in 1:1, 4:5 & 9:16 ratios',
      'YouTube thumbnails, channel banners & podcast covers',
      'Highlight icons & unified brand grid styling',
      'Editable Canva, PSD or Illustrator source templates',
    ],
    specs: [
      'Optimized sRGB color profiles for crisp mobile rendering',
      'Safe-zone placement for platform UI overlays',
      'Fast campaign batch turnarounds for launches',
    ],
    steps: [
      'Visual audit of existing feed, audience & ad goals',
      'Core campaign look-and-feel key visual creation',
      'Full resize rollout across posts, stories & ad ratios',
      'Organized asset kit delivery with quick usage guide',
    ],
    turnaround: '2–4 business days',
    coverImage: '/images/work-social.jpg',
  },
  {
    id: 'poster-event',
    slug: 'poster-flyer-event-graphics',
    icon: 'Megaphone',
    tag: 'Bold Scale',
    idealFor: 'Events, exhibitions, launches & retail',
    title: 'Poster, Flyer & Event Graphics',
    description:
      'Eye-catching exhibition posters, promotional flyers, event invitations, trade-show backdrops, standees, and outdoor hoarding artwork built to command distance.',
    longDescription:
      'Large-format graphics need fearless composition and instant hierarchy from across the street or gallery floor. We design cohesive visual packs spanning print posters, hand flyers, roll-up standees, stage backdrops, badges, and printed invites so every touchpoint at your event feels unified and unforgettable.',
    deliverables: [
      'A3/A2/A1 exhibition & promotional poster artwork',
      'Double-sided print flyers & door-drop leaflets',
      'Roll-up standees, vinyl banners & stage backdrops',
      'Event invitations, RSVP cards & attendee badges',
      'Large-format vector print files scaled cleanly',
    ],
    specs: [
      'Viewing-distance legibility check & bold color contrast',
      'High-DPI vector output suitable for billboard scaling',
      'Screen-print, offset & digital print color separation',
    ],
    steps: [
      'Event theme brief, dimensions & print vendor specs',
      'Key poster concept setting the bold visual language',
      'Adaptation across flyers, standees, signage & passes',
      'Press-ready export check with exact trim & grommet margins',
    ],
    turnaround: '3–5 business days',
    customArt: 'posters',
  },
  {
    id: 'illustration-type',
    slug: 'custom-illustration-typography',
    icon: 'PenTool',
    tag: 'Bespoke Art',
    idealFor: 'Editorial, apparel & distinctive brands',
    title: 'Custom Illustration & Typography',
    description:
      'One-of-a-kind vector illustrations, editorial spot artwork, custom icon families, brand patterns, and expressive display lettering with true personality.',
    longDescription:
      'When stock graphics fail to capture what makes your brand special, original illustration fills the gap. We draw bespoke geometric art, editorial spot illustrations, repeating surface patterns, cohesive icon sets, and custom display wordmarks built cleanly in vector paths for limitless scaling on packaging, apparel, prints, and digital campaigns.',
    deliverables: [
      'Custom vector editorial & hero campaign illustrations',
      'Consistent brand icon families (line, solid or duotone)',
      'Seamless repeating patterns for tissue paper & packaging',
      'Hand-crafted display lettering & custom wordmarks',
      'Merchandise, tote bag & apparel print separations',
    ],
    specs: [
      'Clean minimal anchor-point vector paths (AI / SVG / EPS)',
      'High-resolution textured raster versions on request',
      'Coordinated stroke weights & unified brand palette',
    ],
    steps: [
      'Visual style exploration, references & rough pencil sketches',
      'Refined line-art composition check before vector coloring',
      'Full color palette application, shading & detail polish',
      'Master vector & print-ready asset delivery',
    ],
    turnaround: '5–8 business days',
    coverImage: '/images/hero-studio.jpg',
  },
];

export const PORTFOLIO_CATEGORIES = ['All', 'Branding', 'Packaging', 'Print', 'Social Media'];

export const PORTFOLIO_ITEMS = [
  {
    id: 'verve-stationery',
    slug: 'verve-architectural-identity',
    title: 'Verve Architectural Identity',
    category: 'Branding',
    year: '2026',
    client: 'Verve Atelier',
    image: '/images/work-branding.jpg',
    summary:
      'A refined geometric monogram, blind-embossed stationery suite, and cobalt-accented visual identity crafted for a contemporary architecture collective.',
    challenge:
      'Verve Atelier needed a timeless identity that reflected structural precision and quiet luxury across printed client dossiers, embossed folders, letterheads, and business cards—without looking cold or overly generic.',
    approach:
      'We engineered an interlocking circular monogram based on drafting compass proportions, paired with generous whitespace, hairline corner marks, uncoated cotton stock, and restrained royal cobalt blue accents that carry effortlessly from blind debossing to deep foil edges.',
    deliverables: [
      'Primary Logo & Interlocking Monogram Grid',
      'Blind-Embossed Business Card Suite',
      'Presentation Folder & Letterhead System',
      'Deep Charcoal Branded Hardcover Notebook',
      'Envelope Liner & Stationery Guidelines PDF',
    ],
    specs: [
      'Paper Stock: 400 gsm uncoated matte cotton',
      'Finish: Blind deboss + royal cobalt foil accent',
      'Software: Adobe Illustrator & InDesign',
    ],
    colorPalette: ['#0F172A', '#1D4ED8', '#E2E8F0', '#F8FAFC'],
  },
  {
    id: 'nordic-monograph',
    slug: 'concrete-and-light-monograph',
    title: 'Concrete & Light Monograph',
    category: 'Print',
    year: '2026',
    client: 'Nordic Form Press',
    image: '/images/work-print.jpg',
    summary:
      'A hardcover architectural print monograph combining disciplined Swiss grid typography, architectural photography, and bold cobalt geometric compositions.',
    challenge:
      'Balancing stark brutalist concrete photography with energetic graphic intervention while preserving calm reading rhythm across a thick hardcover publication.',
    approach:
      'We built an asymmetric 12-column Swiss editorial grid with exposed guide rules integrated as decorative rhythm lines. Deep navy and royal cobalt color blocks frame key architectural crops, giving every spread gallery-poster presence while keeping typography airy and disciplined.',
    deliverables: [
      'Complete Hardcover Editorial Grid System',
      'Interior Photo-Graphic Spread Layouts',
      'Front Cover, Spine & Dust-Jacket Artwork',
      'Color-Proofed CMYK Pre-Press Package',
      'Typography & Caption Hierarchy Spec',
    ],
    specs: [
      'Format: 240 × 300 mm Smyth-sewn hardcover',
      'Stock: 150 gsm archival matte art paper',
      'Software: Adobe InDesign & Photoshop',
    ],
    colorPalette: ['#1E3A8A', '#2563EB', '#64748B', '#F1F5F9'],
  },
  {
    id: 'kinetic-social-kit',
    slug: 'pulse-geometric-campaign',
    title: 'Pulse Geometric Campaign',
    category: 'Social Media',
    year: '2026',
    client: 'Pulse Design Week',
    image: '/images/work-social.jpg',
    summary:
      'A modular graphic campaign system of coordinated social cards, announcement flyers, and visual pattern tiles uniting print posters with digital feeds.',
    challenge:
      'Pulse Design Week needed dozens of fast-turnaround speaker announcements, schedule cards, and countdown graphics that stayed visually recognizable without repeating the exact same static layout.',
    approach:
      'We crafted a playful modular tile language using quarter-circles, crisp stripe rhythms, dot grids, and cobalt/charcoal/white contrast. Every post snaps cleanly to the same typographic anchor system while allowing fresh geometric combinations for each speaker and workshop.',
    deliverables: [
      'Modular Geometric Pattern & Shape Library',
      'Instagram Carousel & Story Announcement Kit',
      'Speaker Feature & Schedule Graphic Cards',
      'Companion Print Flyers & Invitation Postcards',
      'Editable Source Templates for Internal Team',
    ],
    specs: [
      'Ratios: 1:1 square, 4:5 portrait & 9:16 vertical',
      'Color Profile: sRGB digital + CMYK flyer pack',
      'Software: Adobe Illustrator & Photoshop',
    ],
    colorPalette: ['#0F172A', '#1D4ED8', '#94A3B8', '#FFFFFF'],
  },
  {
    id: 'solis-packaging',
    slug: 'solis-botanical-packaging',
    title: 'Solis Botanical Packaging',
    category: 'Packaging',
    year: '2026',
    client: 'Solis Apothecary',
    customArt: 'packaging',
    summary:
      'Sculptural matte-finish cartons and typographic apothecary labels engineered for tactile unboxing, zero visual clutter, and crisp retail shelf contrast.',
    challenge:
      'Skincare shelves are crowded with glossy gradients and microscopic text. Solis wanted packaging that felt calm, architectural, and unmistakably distinct both in-store and in unboxing photographs.',
    approach:
      'We paired bright matte ivory boxes against royal cobalt side panels and a matte charcoal canister wrapped in a crisp white typographic band. Clear geometric emblems distinguish each formulation instantly so buyers understand the line in a glance.',
    deliverables: [
      'Outer Folding Carton Dieline Artwork',
      'Cylindrical Canister Wrap-Around Label',
      'Dropper Bottle Front & Compliance Label',
      'Pantone Spot Color & Matte Finish Callouts',
      'Shelf-Ready Presentation Mockup Series',
    ],
    specs: [
      'Spot Ink: Pantone 2728 C + rich matte black',
      'Finish: Soft-touch matte lamination + blind line',
      'Software: Adobe Illustrator (Press-Ready PDF/X-4)',
    ],
    colorPalette: ['#0B1220', '#1D4ED8', '#DBEAFE', '#F8FAFC'],
  },
  {
    id: 'swiss-poster-trio',
    slug: 'form-and-rhythm-poster-series',
    title: 'Form & Rhythm Poster Series',
    category: 'Print',
    year: '2025',
    client: 'Jaipur Visual Triennial',
    customArt: 'posters',
    summary:
      'A limited-edition trio of screen-printed A1 exhibition posters exploring balance, modular circles, and high-contrast Swiss typographic tension.',
    challenge:
      'Creating three standalone posters that work individually across city cafes and bookshops yet lock together as one bold gallery triptych inside the exhibition foyer.',
    approach:
      'Each poster alternates the dominant background—crisp white, obsidian charcoal, and saturated royal cobalt—while repeating strict geometric proportions and tight uppercase display typography at the base for cohesive museum presence.',
    deliverables: [
      '3× A1 Exhibition Poster Master Artworks',
      'Spot-Color Screen-Print Film Separations',
      'Companion Folding Exhibition Program',
      'Directional Gallery Signage & Placards',
    ],
    specs: [
      'Dimensions: A1 (594 × 841 mm) archival print',
      'Print Method: 3-color flat matte screen-print',
      'Software: Adobe Illustrator',
    ],
    colorPalette: ['#1D4ED8', '#0F172A', '#60A5FA', '#F8FAFC'],
  },
  {
    id: 'atelier-brand-desk',
    slug: 'forma-modular-grid-system',
    title: 'Forma Modular Grid System',
    category: 'Branding',
    year: '2025',
    client: 'Kairo Studio',
    image: '/images/hero-studio.jpg',
    summary:
      'Comprehensive geometric logo construction rules, Pantone swatch pairing, and scalable brand identity sheets built for print and digital consistency.',
    challenge:
      'Kairo Studio had an inconsistent legacy logo that warped across embroidery, small social avatars, and printed stationery sheets.',
    approach:
      'We redrew their symbol using exact concentric construction ratios, locked in optical spacing, paired neutral slate tones with a disciplined cobalt signature swatch, and documented strict sizing rules across every print and digital medium.',
    deliverables: [
      'Precision Concentric Logo Construction Sheet',
      'Pantone, CMYK, RGB & HEX Color Deck',
      'Minimum Size & Clear-Space Rules Manual',
      'Vector Master Archive (AI, EPS, SVG, PDF)',
    ],
    specs: [
      'Precision: Clean vector geometry at any scale',
      'Color Match: Cross-tested uncoated/coated chips',
      'Software: Adobe Illustrator & InDesign',
    ],
    colorPalette: ['#1D4ED8', '#475569', '#93C5FD', '#FFFFFF'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Creative Discovery',
    description:
      'We study your brand story, audience, packaging or print specs, and visual competitors to define a clear, unmistakable creative direction before opening any software.',
  },
  {
    step: '02',
    title: 'Moodboard & Concepts',
    description:
      'We curate visual references, explore hand-drawn pencil thumbnails, pair purposeful typefaces, and present original concepts inside realistic print and digital mockups.',
  },
  {
    step: '03',
    title: 'Refinement Rounds',
    description:
      'Through focused collaborative feedback, we fine-tune kerning, spacing, hierarchy, color contrast, bleed margins, and optical balance until every pixel and line feels intentional.',
  },
  {
    step: '04',
    title: 'Master Delivery',
    description:
      'You receive a neatly organized archive of editable vector source files (AI, EPS, SVG), high-resolution PNG/JPG exports, and press-ready CMYK PDFs with commercial rights.',
  },
];

export const PRICING_PACKAGES = [
  {
    name: 'Brand Starter',
    price: '$390',
    period: 'one-time',
    description: 'Ideal for new founders and creators launching with a polished, memorable visual identity.',
    features: [
      '2 original logo concepts',
      'Color palette & font pairing',
      'Business card design (print-ready)',
      '2 revision rounds',
      'Vector AI, SVG & PNG files',
    ],
    highlighted: false,
  },
  {
    name: 'Complete Identity',
    price: '$950',
    period: 'one-time',
    description: 'Our signature graphic design package covering logo, stationery, print collateral, and social kit.',
    features: [
      '3 distinct logo & monogram concepts',
      'Full Brand Guidelines PDF (16 pages)',
      'Stationery suite (card, letterhead, envelope)',
      '10 branded social media post templates',
      '3 revision rounds + full commercial rights',
    ],
    highlighted: true,
  },
  {
    name: 'Design Retainer',
    price: '$1,450',
    period: '/month',
    description: 'Dedicated ongoing graphic design support for growing brands with weekly print & campaign needs.',
    features: [
      'Priority social media & ad creatives',
      'Flyers, posters, brochures & deck layouts',
      'Packaging updates & label variations',
      'Fast iterative draft turnarounds',
      'Direct communication with lead designer',
    ],
    highlighted: false,
  },
];

export const BLOG_POSTS = [
  {
    id: 'cmyk-vs-pantone',
    slug: 'cmyk-vs-pantone-packaging-print-guide',
    category: 'Print Production',
    readTime: '6 min read',
    date: 'Dec 10, 2026',
    author: 'FormaStudio Print Desk',
    title: 'CMYK vs. Pantone: Preparing Packaging Files for Zero Print Surprises',
    excerpt:
      'Learn how spot inks, bleed margins, paper coatings, and pre-press checks protect the final look of your printed boxes, labels, and brochures.',
    image: '/images/work-print.jpg',
    takeaways: [
      'Never send raw RGB digital artwork straight to a commercial press.',
      'Use Pantone (PMS) spot inks when exact brand-color repeatability across batches matters.',
      'Always include 3 mm bleeds, outlined vector fonts, and 300 DPI linked photography.',
    ],
    sections: [
      {
        heading: 'Why colors look different on paper than on screen',
        paragraphs: [
          'One of the most expensive mistakes brands make before a packaging run is sending an RGB digital file straight to the press. Computer and phone screens emit light directly into your eyes, while paper absorbs reflected ink. That is why electric blues, neon corals, and luminous greens often appear noticeably flatter once printed unless carefully converted and calibrated.',
          'Before designing packaging or print collateral, establish how your chosen paper stock behaves. Uncoated matte cotton paper drinks ink slightly and softens dark tones, while coated gloss or silk stocks hold sharper contrast and deeper saturation.',
        ],
      },
      {
        heading: 'When CMYK four-color printing is the right choice',
        paragraphs: [
          'CMYK (Cyan, Magenta, Yellow, and Key/Black) layers microscopic halftone dots to simulate thousands of hues. For photography-heavy brochures, catalogs, flyers, magazines, and multi-color cartons, CMYK delivers strong visual depth at a practical budget.',
          'When working in CMYK, keep total ink coverage reasonable so rich dark backgrounds dry cleanly without smudging. Instead of using pure 100% black alone for large panels, designers typically specify a balanced rich black formula tailored to the print house.',
        ],
      },
      {
        heading: 'When to invest in Pantone (PMS) spot inks',
        paragraphs: [
          'If your brand owns a signature royal cobalt, emerald green, or heritage crimson that must look identical across boxes, bottle labels, tissue paper, and business cards printed at different vendors, a Pantone spot color eliminates guesswork.',
          'Pantone inks are pre-mixed like house paint before hitting the press, producing smooth, crisp solid fills free from halftone dot patterns—especially valuable for minimalist packaging, logos, and small typography.',
        ],
      },
      {
        heading: 'Your pre-press checklist before approving production',
        paragraphs: [
          'Every file leaving FormaStudio goes through a strict pre-flight routine: verify a minimum 3 mm bleed beyond the cut line, keep crucial text at least 5 mm inside the trim line, outline all typography so missing fonts never substitute, confirm 300 DPI resolution for linked photos, and request a physical hard proof on the actual stock before scaling up to thousands of units.',
        ],
      },
    ],
  },
  {
    id: 'minimalist-logo-marks',
    slug: 'why-minimalist-logo-marks-outlast-trends',
    category: 'Brand Identity',
    readTime: '5 min read',
    date: 'Dec 03, 2026',
    author: 'FormaStudio Brand Team',
    title: 'Why Minimalist Logo Marks Outlast Passing Design Trends',
    excerpt:
      'From tiny circular social avatars to blind-embossed box lids, geometric clarity ensures your mark stays sharp and unmistakable at every scale.',
    image: '/images/work-branding.jpg',
    takeaways: [
      'A logo should work decisively in solid black on white before adding any color.',
      'Simple geometric silhouettes survive embroidery, foil stamping, and tiny app icons.',
      'Timeless brand marks reduce costly rebranding cycles as your business grows.',
    ],
    sections: [
      {
        heading: 'A logo is a memory shortcut, not a full illustration',
        paragraphs: [
          'Great graphic design solves a visual recall problem. A customer may only glimpse your symbol for half a second on a delivery box, storefront sign, or scrolling feed. When a mark relies on fragile hairlines, heavy drop shadows, or complex overlapping gradients, the brain struggles to retain its shape.',
          'Minimalist, grid-constructed marks thrive because every curve and counter carries purpose. Think of the marks you can sketch from memory in five seconds—their power comes from disciplined subtraction.',
        ],
      },
      {
        heading: 'The monochrome and miniature scale stress tests',
        paragraphs: [
          'Before presenting any logo direction, we test it in pure black on white at just 16–24 pixels tall and reverse it white on dark slate. If tiny details collapse into a blur or the silhouette loses balance without color effects, we refine the geometry until it stays razor-sharp.',
          'That same clarity guarantees flawless reproduction when embroidered on staff polo shirts, laser-etched on metal, stamped in gold foil, or blind-debossed onto heavy cotton stationery.',
        ],
      },
      {
        heading: 'Pairing a simple mark with expressive typography',
        paragraphs: [
          'Minimalist does not mean boring or soulless. When the symbol stays clean and structural, subtle personality shines through bespoke kerning, a distinctive uppercase wordmark, a thoughtful color swatch, and rich packaging materials. Together, they age gracefully for a decade instead of feeling dated next season.',
        ],
      },
    ],
  },
  {
    id: 'scroll-stopping-social-systems',
    slug: 'building-cohesive-social-media-graphic-systems',
    category: 'Social Design',
    readTime: '5 min read',
    date: 'Nov 24, 2026',
    author: 'FormaStudio Campaign Lab',
    title: 'Building Cohesive Social Media Graphic Systems That Stand Out',
    excerpt:
      'Consistency in spacing, type hierarchy, and color contrast turns casual scrollers into loyal followers who recognize your brand instantly.',
    image: '/images/work-social.jpg',
    takeaways: [
      'Anchor every post with consistent fonts, margins, and a 60–30–10 color balance.',
      'Design for mobile viewing distance first—big headlines beat crowded paragraphs.',
      'Modular reusable templates speed up campaigns while keeping visual harmony.',
    ],
    sections: [
      {
        heading: 'Why mismatched templates quietly erode brand trust',
        paragraphs: [
          'Audiences decide whether a brand feels credible within a split second of scrolling. Grabbing a different free template every week—switching fonts, shadows, icon styles, and clashing palettes—makes even exceptional products look amateur or inconsistent.',
          'A cohesive visual system creates familiarity. When every announcement, carousel slide, and ad creative speaks the same visual language, viewers recognize your work before even glancing at your handle.',
        ],
      },
      {
        heading: 'The three anchors of a strong social visual kit',
        paragraphs: [
          'First, define a bold display hierarchy: one crisp headline weight for hooks, one readable supporting style, and generous padding so copy breathes. Second, apply a disciplined 60–30–10 color split—neutral canvas, primary ink, and a single confident accent like royal cobalt blue. Third, maintain repeatable grid margins across square, portrait, and vertical story sizes.',
        ],
      },
      {
        heading: 'Designing carousels people actually finish swiping',
        paragraphs: [
          'Treat every carousel like a miniature editorial brochure. Open Slide 1 with one clear visual focal point and a sharp promise, keep each middle slide focused on a single digestible idea, and use recurring visual cues (subtle lines, page counters, or continuous color shapes) that naturally pull the thumb to the next frame.',
        ],
      },
    ],
  },
  {
    id: 'swiss-grid-typography',
    slug: 'swiss-grid-typography-for-editorial-and-print',
    category: 'Typography',
    readTime: '6 min read',
    date: 'Nov 16, 2026',
    author: 'FormaStudio Editorial Desk',
    title: 'Mastering Swiss Grid Typography for Brochures, Menus & Lookbooks',
    excerpt:
      'How invisible columns, baseline rhythm, and disciplined whitespace turn dense business information into effortless, high-end print layouts.',
    image: '/images/hero-studio.jpg',
    takeaways: [
      'A multi-column grid speeds up design decisions and locks visual alignment across pages.',
      'Whitespace is not wasted paper—it signals confidence and improves reading comfort.',
      'Stick to two complementary typeface families with clear weight contrast.',
    ],
    sections: [
      {
        heading: 'What makes a grid feel calm and authoritative',
        paragraphs: [
          'Swiss graphic design revolutionized print communication with a simple insight: readers trust content that feels organized. An invisible mathematical grid aligns headlines, body columns, photography edges, and page numbers onto predictable vertical and horizontal rails.',
          'Even when a brochure or restaurant menu carries dozens of items and specifications, a sturdy grid prevents clutter and directs the eye cleanly from title to detail to call-to-action.',
        ],
      },
      {
        heading: 'Building legible hierarchy without shouting',
        paragraphs: [
          'Novice layouts often make every sentence bold, colored, and oversized—which leaves nothing emphasized. Instead, establish calm contrast through scale, weight, and generous margins. Pairing a geometric display sans-serif for headlines with a clean, balanced body face creates rhythm that feels contemporary yet timeless.',
        ],
      },
      {
        heading: 'Common editorial mistakes to avoid before printing',
        paragraphs: [
          'Watch out for cramped inner binding gutters where text disappears into the spine, tiny light-grey captions that vanish on textured paper, and long line lengths exceeding roughly 65–75 characters. Tightening these details elevates an everyday company profile into a keepsake piece.',
        ],
      },
    ],
  },
  {
    id: 'packaging-dielines-basics',
    slug: 'packaging-dielines-finishes-explained',
    category: 'Packaging',
    readTime: '5 min read',
    date: 'Nov 08, 2026',
    author: 'FormaStudio Packaging Desk',
    title: 'Packaging Dielines & Luxury Finishes Explained for Growing Brands',
    excerpt:
      'A plain-English guide to cut lines, fold creases, embossing, matte lamination, and metallic foil stamping before sending boxes to print.',
    customArt: 'packaging',
    takeaways: [
      'Always request the exact structural dieline PDF from your box manufacturer first.',
      'Keep key artwork away from crease folds, glue flaps, and tuck tabs.',
      'Selective finishes like spot UV or blind embossing elevate minimalist designs.',
    ],
    sections: [
      {
        heading: 'Reading a packaging dieline like a designer',
        paragraphs: [
          'A dieline is the flat blueprint showing how your box or pouch gets cut, folded, and glued. Solid lines typically mark sharp cuts, dashed lines indicate fold creases, and shaded strips highlight unprinted glue tabs where ink or varnish must be left clear so adhesives bond reliably.',
          'Starting design work on your actual manufacturer dieline—not an approximate box sketch—saves days of painful repositioning later.',
        ],
      },
      {
        heading: 'Choosing finishes that match your brand personality',
        paragraphs: [
          'Matte soft-touch lamination delivers a velvety, understated luxury feel that pairs beautifully with minimalist typography. Adding glossy spot UV strictly over a logo or pattern creates tactile contrast when light glides across the lid. Metallic foil stamping and blind debossing offer timeless shelf sparkle without loud printed gradients.',
        ],
      },
      {
        heading: 'Don’t forget regulatory & retail details',
        paragraphs: [
          'Real retail packaging always makes room for clean barcodes, net weight, batch dates, ingredient tables, and recycling symbols. Planning those technical panels neatly inside your initial layout keeps the front face crisp, calm, and gallery-worthy.',
        ],
      },
    ],
  },
  {
    id: 'designing-bold-event-posters',
    slug: 'designing-high-impact-posters-and-flyers',
    category: 'Print Posters',
    readTime: '4 min read',
    date: 'Oct 29, 2026',
    author: 'FormaStudio Studio Team',
    title: 'How to Design High-Impact Posters & Flyers People Stop to Read',
    excerpt:
      'Balance bold geometry, focal contrast, and three-tier reading distance so event posters communicate effortlessly across any venue.',
    customArt: 'posters',
    takeaways: [
      'Design for three distances: across the room (hook), two meters (info), and close-up (details).',
      'Limit competing colors to preserve instant focal contrast.',
      'Always use vector shapes and large-format export specs for crisp A1 printing.',
    ],
    sections: [
      {
        heading: 'The three-second distance hierarchy',
        paragraphs: [
          'Unlike a brochure held in someone’s hand, a poster competes with moving crowds, street lighting, and neighboring flyers. Successful posters obey three viewing levels: a bold central shape or title visible from across the room, event theme and date readable from a few steps away, and venue details tidy near the bottom.',
        ],
      },
      {
        heading: 'Why fearless color blocking beats cluttered collages',
        paragraphs: [
          'Packing ten photographs and five fonts onto one flyer blurs the message. Instead, choose one striking visual focal point, lock in a decisive palette—such as obsidian charcoal, crisp white, and vibrant cobalt blue—and let generous breathing room do the heavy lifting.',
        ],
      },
      {
        heading: 'Scaling cleanly from flyers to large exhibition banners',
        paragraphs: [
          'When posters, roll-up standees, hand flyers, and attendee passes are built as vector compositions, every element scales smoothly from pocket-size invites up to towering venue backdrops without pixelation or jagged edges.',
        ],
      },
    ],
  },
];

export const STUDIO_FAQS = [
  {
    q: 'What final file formats will I receive?',
    a: 'Depending on the project, you receive editable vector master files (AI, EPS, SVG), high-resolution PNG/JPG exports for digital platforms, and press-ready CMYK PDFs with crop and bleed margins for commercial printers.',
  },
  {
    q: 'Do you offer non-graphic services like coding or web development?',
    a: 'No. FormaStudio focuses exclusively on graphic design—brand identity, logos, packaging, print & editorial layouts, posters, social media creatives, and custom illustrations.',
  },
  {
    q: 'How do revisions work during a design project?',
    a: 'Every package specifies structured revision rounds so you can gather consolidated feedback on typography, colors, spacing, and layout before approving final production exports.',
  },
  {
    q: 'Who owns the rights to the finished artwork?',
    a: 'Upon full settlement of the project invoice, you receive complete commercial usage rights to the final approved graphic design deliverables. Unused exploratory drafts remain with the studio.',
  },
  {
    q: 'Can you prepare files specifically for my local printer or box vendor?',
    a: 'Yes. Share your printer’s dieline template, bleed specs, or color profile requirements and we will format the final PDF/X-4 production files directly to their guidelines.',
  },
  {
    q: 'How do I get started with a graphic design brief?',
    a: 'You can reach us directly by email or phone from the Direct Contact strip on any page, or submit your deliverables, timeline, and brief through the Contact page form.',
  },
];

export const LEGAL_PAGES = {
  privacy: {
    id: 'privacy',
    path: '/privacy-policy',
    title: 'Privacy Policy',
    shortLabel: 'Privacy Policy',
    lastUpdated: 'December 19, 2026',
    intro:
      'At FormaStudio, we respect your privacy and are committed to safeguarding the personal information you share with us when exploring our graphic design services, submitting a project inquiry, or interacting with our website.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: [
          'When you submit a contact or project brief form, we may collect your full name, email address, phone number (optional), selected graphic design service, estimated budget range, and any creative brief details you voluntarily provide.',
          'We may also collect non-identifying technical data such as browser type, device viewport, referring page, and cookie preferences (only when permitted by your consent settings) to maintain website performance and security.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        body: [
          'To respond to graphic design inquiries, prepare project proposals, share turnaround timelines, and communicate regarding active branding, packaging, print, or creative design projects.',
          'To improve our portfolio presentation, resolve technical issues, prevent spam submissions, and comply with legal or invoicing obligations.',
          'We never sell, rent, or trade your personal contact details to third-party data brokers.',
        ],
      },
      {
        heading: '3. Affiliate Links & Third-Party Resources',
        body: [
          'Some links on this website are affiliate links pointing to graphic design tools, fonts, mockup assets, or print services we independently evaluate. Clicking such links may direct you to a third-party website governed by its own privacy policy.',
          'Please review the privacy notices of any external site you visit. We may earn a small referral commission at no additional cost to you.',
        ],
      },
      {
        heading: '4. Data Retention & Security',
        body: [
          'Inquiry submissions and client communication records are retained only for as long as necessary to fulfill project commitments, provide follow-up support (such as re-sending master vector files), or meet statutory accounting requirements.',
          'We apply reasonable administrative and technical safeguards to protect personal data against unauthorized access, alteration, or disclosure.',
        ],
      },
      {
        heading: '5. Your Rights & Contact',
        body: [
          'You may request access to, correction of, or deletion of your personal data at any time, or withdraw consent for optional cookies using the Cookie Preferences control in our footer.',
          'For privacy-related questions, please email hello@formastudio.design with the subject line "Privacy Request".',
        ],
      },
    ],
  },
  cookies: {
    id: 'cookies',
    path: '/cookies-policy',
    title: 'Cookies Policy',
    shortLabel: 'Cookies',
    lastUpdated: 'December 19, 2026',
    intro:
      'This Cookies Policy explains what cookies and local storage technologies FormaStudio uses, why we use them, and how you can accept, reject, or customize your preferences at any time.',
    sections: [
      {
        heading: '1. What Are Cookies?',
        body: [
          'Cookies are small text files stored on your device by your browser when you visit a website. Along with browser localStorage, they help remember your preferences (such as your cookie consent choice) and ensure smooth, reliable site functionality.',
        ],
      },
      {
        heading: '2. Categories of Cookies We Use',
        body: [
          'Strictly Necessary Cookies (Always Active): Required for core website operation, navigation, and storing your cookie consent choice. These cannot be disabled because the site cannot function properly without them.',
          'Analytics & Performance Cookies (Optional): Help us understand which graphic design services, portfolio case studies, and blog posts visitors find most useful so we can refine our work. These remain off unless you opt in.',
          'Marketing & Affiliate Attribution Cookies (Optional): Used when you click recommended design software, typography, or print-partner affiliate links to attribute commissions accurately without changing your purchase price.',
        ],
      },
      {
        heading: '3. Managing Your Cookie Preferences',
        body: [
          'On your first visit, our cookie consent pop-up allows you to choose "Accept All", "Essential Only", or "Customize" individual categories.',
          'You can update or revoke your consent at any moment by clicking the "Manage Cookie Preferences" button below or selecting Cookies in the website footer. You may also clear or block cookies directly through your browser settings.',
        ],
      },
      {
        heading: '4. Cookie Storage Duration',
        body: [
          'Your saved consent preference is stored locally in your browser until you clear site data or manually update your preferences. Optional third-party affiliate or analytics cookies follow the expiration periods set by those respective providers.',
        ],
      },
      {
        heading: '5. Updates to This Policy',
        body: [
          'We may occasionally update this Cookies Policy to reflect changes in our website tools or legal compliance standards. The "Last Updated" date at the top of this page indicates the most recent revision.',
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    path: '/terms-and-conditions',
    title: 'Terms & Conditions',
    shortLabel: 'Terms & Conditions',
    lastUpdated: 'December 19, 2026',
    intro:
      'These Terms & Conditions govern your access to the FormaStudio website and outline the standard terms under which we deliver graphic design services, including logo design, brand identity, packaging, print layouts, social creatives, and custom illustrations.',
    sections: [
      {
        heading: '1. Scope of Graphic Design Services',
        body: [
          'FormaStudio exclusively provides graphic design and visual communication services. Exact deliverables, file formats (such as AI, EPS, SVG, PNG, or press-ready CMYK PDF), revision limits, and delivery timelines are agreed upon in writing in your project proposal or invoice before work begins.',
          'Additional concepts, print sourcing, or work beyond the approved project brief may be quoted separately.',
        ],
      },
      {
        heading: '2. Payments & Deposits',
        body: [
          'Custom graphic design projects typically begin upon receipt of a 50% upfront deposit, with the remaining 50% due prior to release of final high-resolution and editable vector master files.',
          'Monthly design retainers are billed in advance at the start of each billing cycle.',
        ],
      },
      {
        heading: '3. Revisions & Client Approvals',
        body: [
          'Each package specifies the number of included revision rounds. Feedback should be consolidated and clear so refinements stay aligned with the project schedule.',
          'Clients are responsible for carefully proofreading all copy, spelling, contact details, barcodes, and dieline measurements before giving final approval for printing. FormaStudio is not liable for press errors discovered after written client sign-off.',
        ],
      },
      {
        heading: '4. Intellectual Property & Commercial Rights',
        body: [
          'Upon full payment of all agreed project fees, the client receives full commercial usage rights to the final approved graphic design deliverables. Rejected concepts, unused sketches, and working intermediate files remain the intellectual property of FormaStudio.',
          'Unless restricted by a mutually signed NDA, FormaStudio reserves the right to showcase completed designs in its portfolio, social media, and case studies.',
        ],
      },
      {
        heading: '5. Affiliate Disclosure & Limitation of Liability',
        body: [
          'Some links on this website are affiliate links; we may earn a commission at no extra cost to you. Our opinions, recommendations, and graphic design articles remain independent and research based.',
          'To the maximum extent permitted by law, FormaStudio shall not be liable for any indirect, incidental, or consequential damages arising from use of this website or third-party printers, fonts, or software vendors.',
        ],
      },
      {
        heading: '6. Contact Information',
        body: [
          'Questions regarding these Terms & Conditions may be sent to hello@formastudio.design.',
        ],
      },
    ],
  },
};
