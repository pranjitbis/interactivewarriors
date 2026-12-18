export type ProductCategory =
  | "UI/UX Design Kits"
  | "Digital Artwork"
  | "Game UI & HUD"
  | "3D & Concept Art";

export interface ProductReview {
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  pricePersonal: number;
  originalPricePersonal: number;
  priceCommercial: number;
  originalPriceCommercial: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  formats: string[];
  fileSize: string;
  version: string;
  resolution: string;
  image: string;
  gallery: string[];
  highlights: string[];
  includedFiles: string[];
  ratingDistribution: { stars: number; percentage: number }[];
  reviews: ProductReview[];
}

export const PRODUCT_CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "UI/UX Design Kits",
  "Digital Artwork",
  "Game UI & HUD",
  "3D & Concept Art",
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "iw-prod-01",
    slug: "onyx-cyber-design-system-pro",
    title: "Onyx Pro — Dark SaaS & Studio UI/UX Design System",
    category: "UI/UX Design Kits",
    subtitle: "480+ Figma Components, Auto-Layout 5.0 & Token Architecture",
    description:
      "A flagship dark-mode Figma design system engineered for modern AI SaaS platforms, gaming dashboards, and creative agencies. Built on semantic variables, responsive breakpoints, and WCAG AA accessible contrast pairs.",
    pricePersonal: 2499,
    originalPricePersonal: 3999,
    priceCommercial: 6499,
    originalPriceCommercial: 9499,
    rating: 4.9,
    reviewCount: 128,
    badge: "BESTSELLER",
    formats: ["Figma", "Design Tokens JSON", "Tailwind Config"],
    fileSize: "184 MB",
    version: "v3.2",
    resolution: "Vector + 4K Previews",
    image: "/images/product-uiux-kit.jpg",
    gallery: [
      "/images/product-uiux-kit.jpg",
      "/images/portfolio-web.jpg",
      "/images/portfolio-app.jpg",
    ],
    highlights: [
      "480+ modular dark & high-contrast Figma components",
      "35 ready-to-ship responsive desktop & mobile screens",
      "Built-in semantic variables synced with Tailwind CSS v4",
      "Complete typography scale, spacing grid & icon set",
      "Lifetime free updates & commercial client usage (Commercial tier)",
    ],
    includedFiles: [
      "Onyx_Pro_Design_System_v3.2.fig",
      "Tailwind_v4_Tokens_Preset.css",
      "Design_Tokens_W3C.json",
      "Interactive_Prototype_Guide.pdf",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 91 },
      { stars: 4, percentage: 7 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Rohan Deshmukh",
        role: "Lead Product Designer",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Saved our team at least 3 weeks of token setup. Every auto-layout frame scales cleanly and the dark surface hierarchy is razor sharp.",
      },
      {
        author: "Ananya Nair",
        role: "Frontend Architect",
        rating: 5,
        date: "1 month ago",
        comment:
          "Having the W3C tokens and Tailwind CSS variables bundled right alongside Figma made designer-to-dev handoff completely frictionless.",
      },
    ],
  },
  {
    id: "iw-prod-02",
    slug: "crimson-ronin-cyberpunk-art-edition",
    title: "Crimson Ronin — Collector Cyberpunk Digital Artwork",
    category: "Digital Artwork",
    subtitle: "8K Ultra-High-Res Fine Art Print & Layered PSD Edition",
    description:
      "Hand-painted by Interactive Warriors Studio concept artists. A moody, rain-soaked cybernetic samurai overlooking a crimson brutalist metropolis — mastered for gallery prints, editorial covers, and desktop/ultrawide displays.",
    pricePersonal: 1299,
    originalPricePersonal: 1999,
    priceCommercial: 4499,
    originalPriceCommercial: 6499,
    rating: 5.0,
    reviewCount: 84,
    badge: "LIMITED EDITION",
    formats: ["8K PNG", "CMYK Print TIFF", "Layered PSD"],
    fileSize: "640 MB",
    version: "Edition 01",
    resolution: "7680 × 5760 px (300 DPI)",
    image: "/images/product-cyber-art.jpg",
    gallery: [
      "/images/product-cyber-art.jpg",
      "/images/hero-warrior.jpg",
      "/images/product-abstract-art.jpg",
    ],
    highlights: [
      "Mastered at 7680 × 5760 px (300 DPI) for museum-grade canvas & metal prints",
      "Includes separated foreground, atmospheric fog, and lighting PSD layers",
      "Color-calibrated sRGB (digital) and CMYK (print) master files",
      "Bonus 21:9 ultrawide & mobile wallpaper crops included",
    ],
    includedFiles: [
      "Crimson_Ronin_8K_sRGB_Master.jpg",
      "Crimson_Ronin_Print_CMYK_300DPI.tiff",
      "Crimson_Ronin_Layered_Breakdown.psd",
      "Wallpaper_Pack_Desktop_Mobile.zip",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 96 },
      { stars: 4, percentage: 4 },
      { stars: 3, percentage: 0 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Kabir Malhotra",
        role: "Art Director",
        rating: 5,
        date: "10 days ago",
        comment:
          "Printed this on a 36-inch matte aluminum panel for our studio wall — the brushwork and crimson lighting depth look unreal in person.",
      },
    ],
  },
  {
    id: "iw-prod-03",
    slug: "vanguard-tactical-game-hud-kit",
    title: "Vanguard Tactical — Sci-Fi Game UI & HUD Kit",
    category: "Game UI & HUD",
    subtitle: "Unity & Unreal Ready Modular HUD, Loadout & Minimap Pack",
    description:
      "Production-ready sci-fi tactical interface kit built for FPS, mech, cyberpunk RPG, and VR titles. Includes 180+ sliced PNG/SVG vector modules, radar grids, weapon wheels, inventory screens, and animated state references.",
    pricePersonal: 1999,
    originalPricePersonal: 2999,
    priceCommercial: 5499,
    originalPriceCommercial: 7999,
    rating: 4.9,
    reviewCount: 93,
    badge: "ENGINE READY",
    formats: ["Figma", "SVG", "Sliced PNG", "Unity Prefab Guide"],
    fileSize: "210 MB",
    version: "v2.4",
    resolution: "4K Vector Scalable",
    image: "/images/product-game-hud.jpg",
    gallery: [
      "/images/product-game-hud.jpg",
      "/images/portfolio-game.jpg",
      "/images/product-uiux-kit.jpg",
    ],
    highlights: [
      "180+ modular HUD components: health bars, radars, crosshairs & weapon wheels",
      "12 full game screens: Main Menu, Loadout, Skill Tree, Settings & Match Lobby",
      "9-slice ready exports engineered for Unity UGUI & Unreal UMG",
      "Crisp crimson, cyan, and tactical amber color themes included",
    ],
    includedFiles: [
      "Vanguard_Game_HUD_Master.fig",
      "Sliced_9Grid_Assets_4K.zip",
      "Vector_Icons_SVG_Set.zip",
      "Unity_Unreal_Import_Docs.pdf",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 89 },
      { stars: 4, percentage: 9 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Devansh Patel",
        role: "Indie Game Developer",
        rating: 5,
        date: "3 weeks ago",
        comment:
          "Dropped the 9-sliced frames directly into Unity Canvas and our vertical slice instantly looked like a AAA shooter.",
      },
    ],
  },
  {
    id: "iw-prod-04",
    slug: "molten-obsidian-3d-sculpture-series",
    title: "Molten Obsidian — 3D Abstract Digital Art Series",
    category: "Digital Artwork",
    subtitle: "6 Bespoke 8K Sculptural Renders + Blender Scene Files",
    description:
      "A curated collection of six sculptural chrome-and-crimson glass digital artworks crafted in Blender Cycles. Designed for luxury web hero backgrounds, album artwork, keynote backdrops, and fine-art digital frames.",
    pricePersonal: 1499,
    originalPricePersonal: 2299,
    priceCommercial: 3999,
    originalPriceCommercial: 5999,
    rating: 4.8,
    reviewCount: 62,
    badge: "NEW RELEASE",
    formats: ["8K PNG", "Blender (.blend)", "EXR 32-bit"],
    fileSize: "1.1 GB",
    version: "Series 04",
    resolution: "7680 × 4320 px",
    image: "/images/product-abstract-art.jpg",
    gallery: [
      "/images/product-abstract-art.jpg",
      "/images/about-vr.jpg",
      "/images/hero-warrior.jpg",
    ],
    highlights: [
      "6 distinct 8K sculptural compositions with transparent & onyx backgrounds",
      "Full Blender Cycles source scenes with procedural glass & chrome shaders",
      "32-bit EXR passes for custom color grading in Photoshop or DaVinci",
      "Ideal for landing page heroes, editorial spreads, and print posters",
    ],
    includedFiles: [
      "Molten_Obsidian_6x_8K_Renders.zip",
      "Blender_Cycles_Master_Scenes.blend",
      "32Bit_EXR_Compositing_Passes.zip",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 86 },
      { stars: 4, percentage: 11 },
      { stars: 3, percentage: 3 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Meera Krishnan",
        role: "Brand Designer",
        rating: 5,
        date: "18 days ago",
        comment:
          "The lighting reflections on the obsidian ribbons are extraordinary. Having the .blend scene let us tweak camera angles for our hero section.",
      },
    ],
  },
  {
    id: "iw-prod-05",
    slug: "velox-mobile-commerce-ui-kit",
    title: "Velox — Dark Mobile Commerce & Fintech App UI Kit",
    category: "UI/UX Design Kits",
    subtitle: "110+ iOS & Android Screens with Interactive Figma Flows",
    description:
      "A conversion-tested mobile application UI/UX kit crafted for luxury e-commerce, digital wallets, and subscription apps. Designed around ergonomic thumb zones, effortless checkout flows, and expressive micro-interaction cues.",
    pricePersonal: 1799,
    originalPricePersonal: 2799,
    priceCommercial: 4999,
    originalPriceCommercial: 7499,
    rating: 4.9,
    reviewCount: 74,
    formats: ["Figma", "Prototype Flows", "Icon Library"],
    fileSize: "142 MB",
    version: "v2.0",
    resolution: "iOS 18 & Android Material Ready",
    image: "/images/portfolio-app.jpg",
    gallery: [
      "/images/portfolio-app.jpg",
      "/images/product-uiux-kit.jpg",
      "/images/portfolio-web.jpg",
    ],
    highlights: [
      "110+ pixel-accurate mobile screens covering onboarding to order tracking",
      "Pre-wired interactive Figma prototype for instant stakeholder demos",
      "Component variants for cards, bottom sheets, OTP inputs & payment modals",
      "Built with 44px+ accessible touch targets and crisp Rajdhani + Inter type",
    ],
    includedFiles: [
      "Velox_Mobile_UI_Kit_v2.fig",
      "Mobile_Component_Sheet.pdf",
      "Custom_SVG_Icon_Pack_240.zip",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 90 },
      { stars: 4, percentage: 8 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Siddharth Verma",
        role: "Startup Founder",
        rating: 5,
        date: "1 month ago",
        comment:
          "We pitched investors using the clickable Figma prototype in 48 hours and immediately moved into Flutter engineering.",
      },
    ],
  },
  {
    id: "iw-prod-06",
    slug: "cyber-sentinel-concept-art-pack",
    title: "Cyber Sentinel — Sci-Fi Warrior Concept & Character Pack",
    category: "3D & Concept Art",
    subtitle: "High-Res Character Turnarounds, Key Art & Armor Breakdown",
    description:
      "Complete studio production art pack featuring the flagship Interactive Warriors armored sentinel. Includes 4K key art, orthographic armor callout sheets, emissive weapon concepts, and lighting study breakdowns.",
    pricePersonal: 1599,
    originalPricePersonal: 2499,
    priceCommercial: 4799,
    originalPriceCommercial: 6999,
    rating: 4.9,
    reviewCount: 51,
    badge: "STUDIO PICK",
    formats: ["4K PNG", "Layered PSD", "Concept Artbook PDF"],
    fileSize: "490 MB",
    version: "v1.5",
    resolution: "6000 × 3375 px",
    image: "/images/hero-warrior.jpg",
    gallery: [
      "/images/hero-warrior.jpg",
      "/images/product-cyber-art.jpg",
      "/images/portfolio-game.jpg",
    ],
    highlights: [
      "Widescreen 6K key artwork with clean lighting & atmosphere layers",
      "Front, side, and back armor callout sheets for 3D modeling reference",
      "Crimson plasma katana & tactical visor detail sheets",
      "24-page digital concept artbook documenting brushwork & color scripts",
    ],
    includedFiles: [
      "Cyber_Sentinel_6K_KeyArt.psd",
      "Character_Turnaround_Sheets.zip",
      "Weapon_Visor_Callouts.zip",
      "Studio_Concept_Artbook.pdf",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 92 },
      { stars: 4, percentage: 8 },
      { stars: 3, percentage: 0 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Tanya Kapoor",
        role: "3D Character Artist",
        rating: 5,
        date: "3 weeks ago",
        comment:
          "The armor paneling callouts and material roughness notes are top notch — super clean reference for sculpting in ZBrush.",
      },
    ],
  },
  {
    id: "iw-prod-07",
    slug: "spatial-vr-interface-kit",
    title: "Aether XR — Spatial Computing & VR Dashboard UI Kit",
    category: "UI/UX Design Kits",
    subtitle: "60+ Glassmorphic Spatial Panels for VisionOS & Meta Quest",
    description:
      "Purpose-built spatial UI/UX kit for AR/VR teams designing floating menus, architectural material switchers, media controllers, and multi-window spatial workspaces with eye-tracking-friendly contrast.",
    pricePersonal: 2199,
    originalPricePersonal: 3499,
    priceCommercial: 5999,
    originalPriceCommercial: 8499,
    rating: 4.8,
    reviewCount: 47,
    formats: ["Figma", "Spatial Spec Sheet", "Unity Canvas Guide"],
    fileSize: "165 MB",
    version: "v1.2",
    resolution: "Retina Spatial Vector",
    image: "/images/portfolio-vr.jpg",
    gallery: [
      "/images/portfolio-vr.jpg",
      "/images/about-vr.jpg",
      "/images/product-uiux-kit.jpg",
    ],
    highlights: [
      "60+ spatial UI cards, gaze-hover states & volumetric modal panels",
      "Calibrated for low eye-strain readability inside VR headsets",
      "Architectural walkthrough configurator & training HUD templates",
      "Includes Unity XR & Unreal UMG spatial scaling guidelines",
    ],
    includedFiles: [
      "Aether_XR_Spatial_UI_Kit.fig",
      "VR_Readability_Ergonomics_Guide.pdf",
      "Spatial_Icon_Set_SVG.zip",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 88 },
      { stars: 4, percentage: 10 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Arjun Joshi",
        role: "XR Developer",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Finally a spatial UI kit that actually understands VR text legibility and distance scaling.",
      },
    ],
  },
  {
    id: "iw-prod-08",
    slug: "neon-apex-3d-environment-artwork",
    title: "Neon Apex — Futuristic Cityscape & Mech Art Collection",
    category: "3D & Concept Art",
    subtitle: "4 Cinematic 8K Environment Keyframes & Color LUTs",
    description:
      "Four sweeping sci-fi environment artworks crafted in Unreal Engine 5 and refined with matte painting. Ideal for game pitch decks, futuristic web campaigns, and collector wall art.",
    pricePersonal: 1399,
    originalPricePersonal: 2199,
    priceCommercial: 4199,
    originalPriceCommercial: 5999,
    rating: 4.9,
    reviewCount: 39,
    formats: ["8K PNG", "Color LUTs (.cube)", "PSD Master"],
    fileSize: "520 MB",
    version: "v1.0",
    resolution: "7680 × 4320 px",
    image: "/images/portfolio-game.jpg",
    gallery: [
      "/images/portfolio-game.jpg",
      "/images/product-cyber-art.jpg",
      "/images/hero-warrior.jpg",
    ],
    highlights: [
      "4 ultra-detailed 8K nocturnal cyberpunk cityscape compositions",
      "Includes 8 studio cinema .CUBE color grading LUTs",
      "Layered PSD lighting & volumetric rain overlays",
      "Royalty-free commercial licensing available for agencies & studios",
    ],
    includedFiles: [
      "Neon_Apex_4x_8K_Artworks.zip",
      "InteractiveWarriors_Cinema_LUTs.zip",
      "Neon_Apex_Lighting_Master.psd",
    ],
    ratingDistribution: [
      { stars: 5, percentage: 90 },
      { stars: 4, percentage: 10 },
      { stars: 3, percentage: 0 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    reviews: [
      {
        author: "Nikhil Rao",
        role: "Creative Producer",
        rating: 5,
        date: "1 month ago",
        comment:
          "Used two keyframes in our game investor deck and the bundled LUTs matched our Unreal trailer seamlessly.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
