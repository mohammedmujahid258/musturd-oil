export interface ProductVariant {
  size: string;
  priceInr: number;
  sku: string;
  container: string;
  priceDisplay?: string;
}

export interface MustardProduct {
  id: string;
  slug: string;
  name: string;
  hindiName: string;
  subtitle: string;
  category: "cooking-oils" | "wellness-specialty";
  origin: string;
  extractionTemp: string;
  pungencyLevel: "Bold & Pungent" | "Mild & Floral" | "Pure & Nutty" | "Therapeutic";
  smokePoint: string;
  badge?: string;
  description: string;
  tastingNotes: string[];
  idealFor: string[];
  accentColor: string;
  imagePath: string;
  contactForPrice?: boolean;
  availability?: "available" | "out-of-stock" | "contact-for-price";
  stockQuantity?: number;
  pricingColumns: {
    smallPackLabel: string;
    smallPackPrice: string;
    oneKgPrice: string;
    tin15KgStatus: string;
    tin15KgState: "available" | "unclear" | "unavailable" | "contact";
  };
  variants: ProductVariant[];
}

export interface BatchCertificate {
  batchCode: string;
  harvestSeason: string;
  seedVariety: string;
  originDistrict: string;
  pressedDate: string;
  pressTempCelsius: number;
  pungencyAitcPercent: number;
  peroxideValueMeqKg: number;
  acidValueMgKohG: number;
  erucicNote: string;
  argemoneTest: "Negative (0.00%)" | "Not Detected";
  mineralOilTest: "Negative (0.00%)";
  fattyAcids: {
    mufa: string;
    pufa: string;
    sfa: string;
    omega3: string;
  };
  labName: string;
}

export interface CulinaryRecipe {
  id: string;
  title: string;
  region: string;
  prepTime: string;
  oilUsed: string;
  heatTechnique: string;
  summary: string;
  ingredients: string[];
  steps: string[];
  chefTip: string;
  tone: "tadka" | "pickle" | "coastal" | "wellness";
}

export interface VerificationReportItem {
  title: string;
  batchLabel: string;
  pdfUrl: string | null;
}

export interface VerificationConfig {
  organicStatus: "pending" | "certified";
  organicBodyName: string | null;
  organicCertNumber: string | null;
  organicCertImageUrl: string | null;
  fssaiNumber: string | null;
  qrVerificationUrl: string | null;
  labReports: VerificationReportItem[];
}

export const VERIFICATION_CONFIG: VerificationConfig = {
  organicStatus: "pending",
  organicBodyName: null,
  organicCertNumber: null,
  organicCertImageUrl: null,
  fssaiNumber: null,
  qrVerificationUrl: null,
  labReports: [],
};

export interface PreparationVideoItem {
  id: string;
  stepNumber: string;
  title: string;
  shortDescription: string;
  videoUrl: string;
  posterUrl?: string;
  durationLabel?: string;
}

export const PREPARATION_VIDEOS: PreparationVideoItem[] = [];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRODUCTS: MustardProduct[] = [
  {
    id: "mustard-oil",
    slug: "mustard-oil-sarson",
    name: "Mustard Oil",
    hindiName: "सरसों",
    subtitle: "Lakdi Kolhu Black Mustard · Bharatpur",
    category: "cooking-oils",
    origin: "Bharatpur & Deeg, Rajasthan",
    extractionTemp: "36°C Wood-Pressed",
    pungencyLevel: "Bold & Pungent",
    smokePoint: "250°C (482°F)",
    badge: "Bestseller",
    description:
      "Slow-crushed from heirloom black mustard seeds in a traditional babool-wood Lakdi Kolhu. Unrefined, gravity-settled, and bottled fresh to preserve natural aroma and crisp pungency.",
    tastingNotes: ["Crisp horseradish lift", "Toasted walnut finish", "Earthy spice"],
    idealFor: ["Bengali fish curries", "Punjabi sarson ka saag", "Heirloom mango achar"],
    accentColor: "#B85D19",
    imagePath: "/images/mustard-oil.jpg",
    pricingColumns: {
      smallPackLabel: "1 Litre (910g)",
      smallPackPrice: "₹260",
      oneKgPrice: "₹280",
      tin15KgStatus: "₹3,900",
      tin15KgState: "available",
    },
    variants: [
      { size: "1 Litre (910g)", priceInr: 260, sku: "SS-SAR-1L", container: "Bottle" },
      { size: "1 KG", priceInr: 280, sku: "SS-SAR-1KG", container: "Bottle" },
      { size: "15 KG Tin", priceInr: 3900, sku: "SS-SAR-15KG", container: "Master Tin" },
    ],
  },
  {
    id: "yellow-mustard",
    slug: "yellow-mustard-pili-sarson",
    name: "Yellow Mustard",
    hindiName: "पीली सरसों",
    subtitle: "Heirloom Yellow Mustard · Alwar",
    category: "cooking-oils",
    origin: "Alwar Plains, Rajasthan",
    extractionTemp: "35°C Wood-Pressed",
    pungencyLevel: "Mild & Floral",
    smokePoint: "248°C (478°F)",
    badge: "Gentle Aroma",
    description:
      "Cold-pressed from sun-cured yellow mustard seeds prized for their luminous golden hue and delicate warmth. Ideal for daily tadka, roasted vegetables, and soothing winter massage.",
    tastingNotes: ["Buttery golden seed", "Mild pepper warmth", "Clean silk finish"],
    idealFor: ["Daily tadka & stir-fries", "Salad dressings", "Winter body massage"],
    accentColor: "#D49B1A",
    imagePath: "/images/yellow-mustard-oil.jpg",
    pricingColumns: {
      smallPackLabel: "1 Litre (910g)",
      smallPackPrice: "₹355",
      oneKgPrice: "₹390",
      tin15KgStatus: "Not clear",
      tin15KgState: "unclear",
    },
    variants: [
      { size: "1 Litre (910g)", priceInr: 355, sku: "SS-PIL-1L", container: "Bottle" },
      { size: "1 KG", priceInr: 390, sku: "SS-PIL-1KG", container: "Bottle" },
    ],
  },
  {
    id: "groundnut-oil",
    slug: "groundnut-oil-moongfali",
    name: "Groundnut Oil",
    hindiName: "मूंगफली",
    subtitle: "Cold-Pressed Peanut Oil · Saurashtra & Rajasthan",
    category: "cooking-oils",
    origin: "Bikaner & Junagadh Belt",
    extractionTemp: "37°C Wood-Pressed",
    pungencyLevel: "Pure & Nutty",
    smokePoint: "232°C (450°F)",
    badge: "Everyday Kitchen",
    description:
      "Sweet, aromatic single-press groundnut oil crushed from bold-kernel roasted-sun peanuts. Rich in heart-friendly MUFA fats with zero foaming during deep-frying.",
    tastingNotes: ["Sweet roasted peanut", "Velvety neutral body", "Clean finish"],
    idealFor: ["Crispy pooris & pakoras", "Gujarati & Marathi sabzis", "Wok sautéing"],
    accentColor: "#8F5B16",
    imagePath: "/images/groundnut-oil.jpg",
    pricingColumns: {
      smallPackLabel: "1 Litre (910g)",
      smallPackPrice: "₹270",
      oneKgPrice: "₹296",
      tin15KgStatus: "₹4,215",
      tin15KgState: "available",
    },
    variants: [
      { size: "1 Litre (910g)", priceInr: 270, sku: "SS-MGF-1L", container: "Bottle" },
      { size: "1 KG", priceInr: 296, sku: "SS-MGF-1KG", container: "Bottle" },
      { size: "15 KG Tin", priceInr: 4215, sku: "SS-MGF-15KG", container: "Master Tin" },
    ],
  },
  {
    id: "coconut-oil",
    slug: "coconut-oil-nariyal",
    name: "Coconut Oil",
    hindiName: "नारियल",
    subtitle: "Virgin Wood-Pressed Copra · Malabar",
    category: "cooking-oils",
    origin: "Kozhikode & Pollachi Groves",
    extractionTemp: "34°C Cold-Pressed",
    pungencyLevel: "Mild & Floral",
    smokePoint: "177°C (350°F)",
    badge: "Edible & Hair",
    description:
      "Crystal-clear virgin coconut oil pressed from sun-dried sulphur-free copra. Naturally rich in lauric acid for coastal cooking, baking, and deep scalp nourishment.",
    tastingNotes: ["Fresh sweet coconut", "Silky melt-in-hand texture", "Zero bleaching"],
    idealFor: ["South Indian avial & stews", "Healthy baking", "Hair & baby massage"],
    accentColor: "#3A4F2B",
    imagePath: "/images/coconut-oil.jpg",
    pricingColumns: {
      smallPackLabel: "1 Litre (910g)",
      smallPackPrice: "₹750",
      oneKgPrice: "₹825",
      tin15KgStatus: "Not available",
      tin15KgState: "unavailable",
    },
    variants: [
      { size: "1 Litre (910g)", priceInr: 750, sku: "SS-NAR-1L", container: "Bottle" },
      { size: "1 KG", priceInr: 825, sku: "SS-NAR-1KG", container: "Bottle" },
    ],
  },
  {
    id: "sesame-oil",
    slug: "sesame-oil-til",
    name: "Sesame Oil",
    hindiName: "तिल",
    subtitle: "Kachi Ghani White & Brown Til · Pali",
    category: "cooking-oils",
    origin: "Pali & Marwar, Rajasthan",
    extractionTemp: "36°C Wood-Pressed",
    pungencyLevel: "Pure & Nutty",
    smokePoint: "210°C (410°F)",
    badge: "Ayurvedic Staple",
    description:
      "Warm, nutty sesame oil rich in natural sesamol antioxidants. Cherished across Indian kitchens for podi, chutneys, winter sweets, and traditional Ayurvedic oil-pulling and abhyanga.",
    tastingNotes: ["Toasted sesame seed", "Warm nutty depth", "Silky mouthfeel"],
    idealFor: ["Gunpowder podi & dosas", "Andhra pickles", "Ayurvedic abhyanga"],
    accentColor: "#7C4710",
    imagePath: "/images/sesame-oil.jpg",
    pricingColumns: {
      smallPackLabel: "1 Litre (910g)",
      smallPackPrice: "₹400",
      oneKgPrice: "₹440",
      tin15KgStatus: "Not available",
      tin15KgState: "unavailable",
    },
    variants: [
      { size: "1 Litre (910g)", priceInr: 400, sku: "SS-TIL-1L", container: "Bottle" },
      { size: "1 KG", priceInr: 440, sku: "SS-TIL-1KG", container: "Bottle" },
    ],
  },
  {
    id: "almond-oil",
    slug: "almond-oil-badam",
    name: "Almond Oil",
    hindiName: "बादाम",
    subtitle: "Sweet Gurbandi & Mamra Press · Apothecary",
    category: "wellness-specialty",
    origin: "Selected Sweet Almonds",
    extractionTemp: "33°C Ultra-Slow Press",
    pungencyLevel: "Mild & Floral",
    smokePoint: "Unheated / Finishing",
    badge: "Pure Badam Rogan",
    description:
      "100% pure cold-pressed sweet almond oil with zero mineral oil or synthetic fragrance. Packed with natural Vitamin E for warm milk, baby nourishment, and glowing skin care.",
    tastingNotes: ["Delicate sweet marzipan", "Featherlight absorption", "Zero additives"],
    idealFor: ["Warm evening milk", "Under-eye & facial care", "Infant massage"],
    accentColor: "#7D4214",
    imagePath: "/images/almond-oil.jpg",
    pricingColumns: {
      smallPackLabel: "100g",
      smallPackPrice: "₹350",
      oneKgPrice: "₹3,500*",
      tin15KgStatus: "Not available",
      tin15KgState: "unavailable",
    },
    variants: [
      { size: "100g", priceInr: 350, sku: "SS-BAD-100G", container: "Apothecary Glass" },
      { size: "1 KG*", priceInr: 3500, sku: "SS-BAD-1KG", container: "Bulk Glass", priceDisplay: "₹3,500*" },
    ],
  },
  {
    id: "black-seed-oil",
    slug: "black-seed-oil-kalonji",
    name: "Black Seed Oil",
    hindiName: "कलौंजी",
    subtitle: "Nigella Sativa First-Press · Pratapgarh",
    category: "wellness-specialty",
    origin: "Pratapgarh, Rajasthan",
    extractionTemp: "34°C Micro-Batch Press",
    pungencyLevel: "Therapeutic",
    smokePoint: "Do Not Heat (Raw Use)",
    badge: "High Thymoquinone",
    description:
      "Potent dark-amber Kalonji oil pressed in tiny batches from aromatic Nigella sativa seeds. Traditionally taken by the half-teaspoon with honey or massaged into the scalp.",
    tastingNotes: ["Peppery oregano spice", "Deep herbal bitterness", "Potent aroma"],
    idealFor: ["Morning immunity spoonful", "Scalp & root strengthening", "Herbal blends"],
    accentColor: "#1C1912",
    imagePath: "/images/black-seed-oil.jpg",
    pricingColumns: {
      smallPackLabel: "100g",
      smallPackPrice: "₹300",
      oneKgPrice: "₹3,000*",
      tin15KgStatus: "Not available",
      tin15KgState: "unavailable",
    },
    variants: [
      { size: "100g", priceInr: 300, sku: "SS-KAL-100G", container: "UV-Amber Glass" },
      { size: "1 KG*", priceInr: 3000, sku: "SS-KAL-1KG", container: "Bulk Glass", priceDisplay: "₹3,000*" },
    ],
  },
  {
    id: "flaxseed-oil",
    slug: "flaxseed-oil-alsi",
    name: "Flaxseed Oil",
    hindiName: "अलसी",
    subtitle: "Cold-Pressed Omega-3 Alsi · Bundelkhand",
    category: "wellness-specialty",
    origin: "Bundelkhand Plateau",
    extractionTemp: "32°C Cold-Pressed",
    pungencyLevel: "Pure & Nutty",
    smokePoint: "Do Not Heat (Cold Drizzle)",
    badge: "Plant Omega-3",
    description:
      "Rich golden-amber flaxseed oil packed with plant-based ALA Omega-3 fatty acids. Pressed at ultra-low temperatures and bottled dark to protect delicate polyunsaturated oils.",
    tastingNotes: ["Fresh grassy flax", "Mild nutty richness", "Smooth finish"],
    idealFor: ["Morning smoothies & curd", "Salad dressings", "Raw finishing drizzle"],
    accentColor: "#6E380C",
    imagePath: "/images/flaxseed-oil.jpg",
    pricingColumns: {
      smallPackLabel: "100g",
      smallPackPrice: "₹60",
      oneKgPrice: "₹600",
      tin15KgStatus: "Not available",
      tin15KgState: "unavailable",
    },
    variants: [
      { size: "100g", priceInr: 60, sku: "SS-ALS-100G", container: "UV-Amber Glass" },
      { size: "1 KG", priceInr: 600, sku: "SS-ALS-1KG", container: "UV-Amber Glass" },
    ],
  },
  {
    id: "castor-oil",
    slug: "castor-oil-arandi",
    name: "Castor Oil",
    hindiName: "अरंडी",
    subtitle: "Hexane-Free Cold-Pressed Arandi · Gujarat",
    category: "wellness-specialty",
    origin: "Patan & Mehsana Farms",
    extractionTemp: "38°C First-Press",
    pungencyLevel: "Therapeutic",
    smokePoint: "External / Therapeutic",
    badge: "Pressed to Order",
    description:
      "Thick, pale-gold ricinoleic-rich Arandi oil pressed without hexane or chemical bleaching. Valued for traditional hair packs, lash care, and soothing joint poultices.",
    tastingNotes: ["Rich viscous texture", "Mild earthy bean note", "Unbleached"],
    idealFor: ["Thick hair & brow packs", "Warm castor oil packs", "Ayurvedic care"],
    accentColor: "#5A4A16",
    imagePath: "/images/castor-oil.jpg",
    contactForPrice: true,
    pricingColumns: {
      smallPackLabel: "Custom Pack",
      smallPackPrice: "Contact for price",
      oneKgPrice: "Contact for price",
      tin15KgStatus: "Contact for price",
      tin15KgState: "contact",
    },
    variants: [
      {
        size: "Custom Pack",
        priceInr: 0,
        sku: "SS-ARA-INQ",
        container: "On Request",
        priceDisplay: "Contact for price",
      },
    ],
  },
];

export const BATCH_CERTIFICATES: Record<string, BatchCertificate> = {
  "RJ-408": {
    batchCode: "RJ-408",
    harvestSeason: "Rabi Harvest 2026",
    seedVariety: "RH-749 Heirloom Black Mustard (Kali Sarson)",
    originDistrict: "Kumher Tehsil, Bharatpur, Rajasthan",
    pressedDate: "18 Nov 2026",
    pressTempCelsius: 35.8,
    pungencyAitcPercent: 0.34,
    peroxideValueMeqKg: 1.8,
    acidValueMgKohG: 0.92,
    erucicNote: "Natural unblended Brassica juncea lipid profile",
    argemoneTest: "Negative (0.00%)",
    mineralOilTest: "Negative (0.00%)",
    fattyAcids: {
      mufa: "60.4%",
      pufa: "21.8%",
      sfa: "5.2%",
      omega3: "10.6%",
    },
    labName: "Jaipur Agri-Purity Testing Lab (NABL Accredited)",
  },
  "RJ-412": {
    batchCode: "RJ-412",
    harvestSeason: "Rabi Harvest 2026",
    seedVariety: "Benoy YSB-9 Yellow Mustard (Pili Sarson)",
    originDistrict: "Behror Belt, Alwar, Rajasthan",
    pressedDate: "24 Nov 2026",
    pressTempCelsius: 34.6,
    pungencyAitcPercent: 0.21,
    peroxideValueMeqKg: 1.4,
    acidValueMgKohG: 0.78,
    erucicNote: "Naturally mild yellow seed profile, rich in tocopherols",
    argemoneTest: "Negative (0.00%)",
    mineralOilTest: "Negative (0.00%)",
    fattyAcids: {
      mufa: "61.9%",
      pufa: "20.5%",
      sfa: "4.9%",
      omega3: "9.8%",
    },
    labName: "Jaipur Agri-Purity Testing Lab (NABL Accredited)",
  },
  "RJ-419": {
    batchCode: "RJ-419",
    harvestSeason: "Rabi Harvest 2026",
    seedVariety: "Groundnut & Sesame Cold-Press Lot",
    originDistrict: "Bikaner & Pali Cluster, Rajasthan",
    pressedDate: "02 Dec 2026",
    pressTempCelsius: 36.9,
    pungencyAitcPercent: 0.0,
    peroxideValueMeqKg: 1.6,
    acidValueMgKohG: 0.85,
    erucicNote: "100% single-seed unblended cold-pressed edible oil",
    argemoneTest: "Negative (0.00%)",
    mineralOilTest: "Negative (0.00%)",
    fattyAcids: {
      mufa: "51.2%",
      pufa: "31.4%",
      sfa: "17.4%",
      omega3: "0.4%",
    },
    labName: "Jaipur Agri-Purity Testing Lab (NABL Accredited)",
  },
};

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Single-Origin Rabi Seed Selection",
    metric: "Moisture < 7.5%",
    summary:
      "We partner directly with 42 smallholder farms across Bharatpur and Alwar, selecting plump, chemical-free seeds cleaned by gravity sieves rather than bleaching washes.",
  },
  {
    step: "02",
    title: "Courtyard Sun-Curing",
    metric: "3 Days Natural Sun",
    summary:
      "Seeds are spread thinly on woven cotton tarps in dry Rajasthan sun. Gentle solar warming naturally activates enzymes without scorching delicate omega-3 oils.",
  },
  {
    step: "03",
    title: "Babool-Wood Lakdi Kolhu Press",
    metric: "11 RPM · 35–37°C",
    summary:
      "Instead of high-speed metal expellers that spike above 110°C, our solid babool-wood mortar and pestle crushes seeds slowly, keeping oil temperature below 38°C.",
  },
  {
    step: "04",
    title: "72-Hour Gravity Settling",
    metric: "Zero Chemical Refining",
    summary:
      "Freshly pressed oil rests undisturbed in food-grade stainless vats so fine seed cake settles naturally, then passes through triple-layer muslin into bottles and 15 KG tins.",
  },
];

export const RECIPES: CulinaryRecipe[] = [
  {
    id: "shorshe-baingan",
    title: "Smoky Shorshe Begun (Charred Eggplant in Mustard Emulsion)",
    region: "Bengal · Kitchen Classic",
    prepTime: "25 mins",
    oilUsed: "Mustard Oil (सरसों)",
    heatTechnique: "Flash-smoke to faint wisp, then drop heat",
    summary:
      "Thick slices of tender eggplant seared until caramelized, then simmered in freshly ground black-and-yellow mustard paste finished with a raw drizzle of Kachi Ghani oil.",
    ingredients: [
      "3 tbsp Mustard Oil (सरसों) — 2 tbsp cooking + 1 tbsp raw finish",
      "2 medium purple eggplants, sliced 1.5 cm thick",
      "2 tbsp soaked mustard seeds ground with 2 green chillies",
      "1/2 tsp nigella seeds (kalonji) & 1/4 tsp turmeric",
    ],
    steps: [
      "Rub eggplant rounds with turmeric, salt, and 1 tsp mustard oil; rest 10 minutes.",
      "Warm 2 tbsp Mustard Oil in heavy cast iron until a faint aromatic wisp rises, lower flame, and sear eggplants golden on both sides.",
      "Crack nigella seeds and slit chillies, swirl in diluted mustard paste with warm water, and simmer gently 5 minutes.",
      "Turn off heat and finish with 1 tbsp uncooked Mustard Oil for bright nasal pungency.",
    ],
    chefTip:
      "Never boil mustard paste on high heat—gentle simmering preserves sweetness and avoids bitterness.",
    tone: "coastal",
  },
  {
    id: "heirloom-mango-achar",
    title: "Grandmother's Sun-Cured Raw Mango Achar",
    region: "North India · Pantry Preserve",
    prepTime: "45 mins + 7 days sun",
    oilUsed: "Mustard Oil (सरसों)",
    heatTechnique: "Gentle warm-and-cool oil infusion (75°C)",
    summary:
      "Tart green Ramkela mangoes cured in rock salt and coarse fennel, submerged in sun-matured high-AITC mustard oil that naturally preserves the jar for over two years.",
    ingredients: [
      "500 ml Mustard Oil (सरसों)",
      "1 kg firm raw green mangoes, chopped with kernel shell",
      "Coarsely cracked fennel, fenugreek, nigella & Kashmiri chilli",
      "50 g rock salt & 15 g Lakadong turmeric",
    ],
    steps: [
      "Toss mango pieces with salt and turmeric; sun-dry on clean muslin for 6 hours to shed excess surface moisture.",
      "Gently warm Mustard Oil until lightly shimmering (about 75°C—do not burn), switch off, and let cool to room warmth.",
      "Coat mangoes in toasted cracked spices and half the oil, pack tightly into sterilized glass jars, and top with remaining oil until submerged.",
      "Rest in bright afternoon sun for 7 days, shaking the jar gently once daily.",
    ],
    chefTip:
      "Natural allyl isothiocyanate in unrefined Mustard Oil acts as a potent botanical preservative against spoilage.",
    tone: "pickle",
  },
  {
    id: "dhaba-garlic-tadka",
    title: "Charred Garlic & Cumin Dal Tadka",
    region: "Rajasthan & Punjab · Everyday Table",
    prepTime: "15 mins",
    oilUsed: "Yellow Mustard (पीली सरसों)",
    heatTechnique: "220°C High-Smoke Tempering",
    summary:
      "Because wood-pressed yellow mustard oil boasts a ~248°C smoke point, it carries blistered whole cumin, crushed garlic cloves, and dried Mathania chillies without scorching.",
    ingredients: [
      "2 tbsp Yellow Mustard Oil (पीली सरसों)",
      "6 cloves heirloom garlic, lightly smashed",
      "1 tsp whole cumin seeds & a pinch of hing (asafoetida)",
      "2 whole dried red chillies & 1/2 tsp Kashmiri chilli powder",
    ],
    steps: [
      "Heat Yellow Mustard Oil in a small iron tadka ladle until shimmering and pale gold.",
      "Drop flame to medium-low; bloom cumin, hing, and smashed garlic until edges turn chestnut brown.",
      "Pull off flame, stir in dried chillies and red chilli powder for 3 seconds, and pour sizzling directly over hot yellow dal.",
      "Cover the pot immediately for 60 seconds to trap the smoky mustard aroma.",
    ],
    chefTip:
      "Yellow Mustard (पीली सरसों) gives the same high-heat crispness as black mustard with a gentler, nutty profile kids love.",
    tone: "tadka",
  },
  {
    id: "winter-abhyanga-ritual",
    title: "Warm Sesame & Almond Abhyanga Ritual",
    region: "Ayurvedic Home Care · Wellness",
    prepTime: "10 mins",
    oilUsed: "Sesame Oil (तिल) + Almond Oil (बादाम)",
    heatTechnique: "Double-boiler warm water bath (40°C)",
    summary:
      "In northern Indian winters, gently warmed cold-pressed sesame and almond oil stimulates circulation, softens dry skin, and calms stiff joints before a warm bath.",
    ingredients: [
      "3 tbsp Sesame Oil (तिल)",
      "1 tsp Almond Oil (बादाम)",
    ],
    steps: [
      "Set a small brass katori of blended oil inside a bowl of hot water for 3 minutes until comfortably body-warm.",
      "Massage in long, rhythmic strokes toward the heart on arms and legs, and circular strokes over knees and shoulders.",
      "Allow 20 minutes for deep absorption before rinsing with warm water.",
    ],
    chefTip:
      "Always patch-test first on sensitive skin and store apothecary bottles away from direct sunlight.",
    tone: "wellness",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "smoking-mustard-oil",
    question: "Do I really need to heat Kachi Ghani mustard oil until it smokes?",
    answer:
      "For deep-frying or milder curries, bringing the oil briefly to a faint wisp of smoke (around 200–220°C) softens sharp allyl isothiocyanate pungency while keeping its nutty richness intact. Always lower the flame for 20 seconds before adding whole spices so they bloom instead of burning. For pickles, chutneys, and Bengali raw finishing drizzles, no heating is needed at all.",
  },
  {
    id: "black-vs-yellow",
    question: "What is the difference between Mustard Oil (सरसों) and Yellow Mustard (पीली सरसों)?",
    answer:
      "Black Mustard Oil (सरसों) produces a deeper amber oil with brisk, horseradish-like pungency ideal for fish, pickles, saag, and rustic tadkas. Yellow Mustard (पीली सरसों) yields a brighter golden oil with softer, buttery warmth—wonderful for daily vegetables, dressings, and body massage.",
  },
  {
    id: "pack-sizes-15kg",
    question: "Which oils are available in 15 KG Tins vs. 100g / 1 KG packs?",
    answer:
      "Mustard Oil (सरसों) at ₹3,900 and Groundnut Oil (मूंगफली) at ₹4,215 are stocked in 15 KG Tins for families, caterers, and restaurants. Specialty wellness oils—Almond, Black Seed (Kalonji), and Flaxseed—are pressed in fresh 100g and 1 KG batches. For Castor Oil (अरंडी) or Yellow Mustard 15 KG Tin inquiries, please contact our millhouse desk.",
  },
  {
    id: "sediment-and-shelf-life",
    question: "Why do I sometimes see a fine golden haze at the bottom of the bottle?",
    answer:
      "Because our oils are 100% unrefined and cloth-settled rather than chemically micro-filtered, tiny natural seed lipids may settle gently over time. Simply swirl the bottle lightly—that haze is a hallmark of genuine cold-pressed oil.",
  },
  {
    id: "lab-testing-purity",
    question: "How do you guarantee zero argemone or mineral oil adulteration?",
    answer:
      "Every pressing batch receives an independent NABL-accredited lab certificate screening for Argemone mexicana alkaloids, mineral oil, peroxide freshness, and acid value. You can enter any batch code (such as RJ-408, RJ-412, or RJ-419) in our Batch Purity Tracer to inspect its exact numbers.",
  },
];
