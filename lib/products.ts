export type CollectionId = "long-line" | "soft-structure" | "warm-ground";

export type Collection = {
  id: CollectionId;
  index: string;
  name: string;
  kicker: string;
  blurb: string;
  tone: "olive" | "oxblood" | "ink";
  image: ProductImage;
};

export type ProductImage = {
  id: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  collection: CollectionId;
  colour: string;
  colourHex: string;
  material: string;
  sizes: string[];
  images: ProductImage[];
  description: string;
  details: { label: string; value: string }[];
  isNew?: boolean;
};

export function imageUrl(id: string, width: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=max&q=80&w=${width}`;
}

export const collections: Collection[] = [
  {
    id: "long-line",
    index: "01",
    name: "Long Line",
    kicker: "Outerwear",
    blurb:
      "Coats and trenches cut long and lean. Wool with weight to it, shoulders left soft, hems that fall past the knee.",
    tone: "olive",
    image: {
      id: "photo-1633821879282-0c4e91f96232",
      alt: "A belted khaki trench coat worn open over a black roll neck",
    },
  },
  {
    id: "soft-structure",
    index: "02",
    name: "Soft Structure",
    kicker: "Tailoring",
    blurb:
      "Tailoring with room to breathe. Unlined blazers, wide trousers, poplin that holds a crease without holding you in.",
    tone: "ink",
    image: {
      id: "photo-1632282005753-29f80ed13c93",
      alt: "Wide bone-coloured trousers worn with a cream knit, seated",
    },
  },
  {
    id: "warm-ground",
    index: "03",
    name: "Warm Ground",
    kicker: "Knitwear & essentials",
    blurb:
      "The layer underneath. Merino, brushed wool and heavy cotton jersey in the colour of paper, sand and clay.",
    tone: "oxblood",
    image: {
      id: "photo-1766056278792-d5b15656b7e8",
      alt: "A bone-coloured merino sweater and matching trousers",
    },
  },
];

export const products: Product[] = [
  {
    slug: "long-line-coat",
    name: "Long Line Coat",
    price: 520,
    collection: "long-line",
    colour: "Camel",
    colourHex: "#b0855c",
    material: "Double-faced wool",
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    images: [
      {
        id: "photo-1744707850576-7e31b3ce5021",
        alt: "Camel wool coat worn with a checked scarf and leather tote",
      },
      {
        id: "photo-1539533113208-f6df8cc8b543",
        alt: "The same camel coat belted, standing against a concrete wall",
      },
      {
        id: "photo-1653875842174-429c1b467548",
        alt: "Camel coat worn open with a wide-brim hat and leather belt",
      },
    ],
    description:
      "The coat the collection is built around. Cut long and straight from double-faced wool, with a single-breasted front that closes quietly and a collar that stands when you turn it up.",
    details: [
      { label: "Fabric", value: "80% wool, 20% recycled polyamide. Milled in Biella, Italy." },
      { label: "Fit", value: "Relaxed through the body, straight through the hip. Model is 178cm and wears a size S." },
      { label: "Care", value: "Dry clean only. Air between wears, brush with a soft brush." },
      { label: "Made in", value: "Portugal, in a family-run atelier of eleven people." },
    ],
  },
  {
    slug: "belted-trench",
    name: "Belted Trench",
    price: 460,
    collection: "long-line",
    colour: "Olive",
    colourHex: "#6f7355",
    material: "Cotton gabardine",
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    images: [
      {
        id: "photo-1633821879282-0c4e91f96232",
        alt: "Belted khaki trench coat worn open over a black roll neck",
      },
      {
        id: "photo-1608635680046-aebf91c1a9c8",
        alt: "The trench worn walking, belt tied at the waist",
      },
      {
        id: "photo-1573545289441-827c028f7a3b",
        alt: "Two figures in trench coats on a concrete street",
      },
    ],
    description:
      "A trench stripped back to what matters: a wide collar, a belt you can knot or leave hanging, and cotton gabardine that softens every time it rains on you.",
    details: [
      { label: "Fabric", value: "100% cotton gabardine, 320gsm, water-repellent finish." },
      { label: "Fit", value: "Oversized. Size down for a closer line." },
      { label: "Care", value: "Machine wash cold, hang to dry, warm iron." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "oversized-overcoat",
    name: "Oversized Overcoat",
    price: 580,
    collection: "long-line",
    colour: "Bone",
    colourHex: "#e7e0d3",
    material: "Brushed wool",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1680690395101-1b2a56c0ac21",
        alt: "Bone overcoat with dropped shoulders worn over wide trousers",
      },
      {
        id: "photo-1680690599369-8878cf3eeb59",
        alt: "The overcoat worn over a black roll neck",
      },
      {
        id: "photo-1755214832310-074c4cc45372",
        alt: "Detail of the self-tie belt knotted in brushed wool",
      },
    ],
    description:
      "Dropped shoulders, a deep armhole and a body wide enough to layer a knit underneath. Brushed wool keeps it soft against the neck, and the belt is long enough to wrap twice.",
    details: [
      { label: "Fabric", value: "90% virgin wool, 10% cashmere. Brushed finish." },
      { label: "Fit", value: "Generous. Takes a knit underneath without pulling." },
      { label: "Care", value: "Dry clean. Rest on a wide hanger." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "wrap-coat",
    name: "Wrap Coat",
    price: 495,
    collection: "long-line",
    colour: "Sand",
    colourHex: "#cbb79b",
    material: "Wool and alpaca",
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    images: [
      {
        id: "photo-1550872199-63f4382fe925",
        alt: "Sand wrap coat with hands in the pockets",
      },
      {
        id: "photo-1728507523169-7e2278089d6b",
        alt: "The wrap coat worn on a cobbled street against a brown wall",
      },
      {
        id: "photo-1728507523256-47e4caeed925",
        alt: "The wrap coat seen from the side in front of a brown wall",
      },
    ],
    description:
      "No buttons, no zip: a wide collar and a self belt do all the work. Wool and alpaca give it a halo that catches the light, and the drape is soft enough to wear open.",
    details: [
      { label: "Fabric", value: "70% wool, 30% alpaca." },
      { label: "Fit", value: "Wrap silhouette, belt included." },
      { label: "Care", value: "Dry clean only." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "double-faced-coat",
    name: "Double-Faced Coat",
    price: 610,
    collection: "long-line",
    colour: "Ink",
    colourHex: "#1f1d1a",
    material: "Double-faced wool",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1739301722226-b60b59c3590a",
        alt: "Ink double-faced coat worn with sunglasses on a grey street",
      },
      {
        id: "photo-1764298493462-071f7e39b02c",
        alt: "The coat worn over an orange skirt, mid-step",
      },
      {
        id: "photo-1613915617430-8ab0fd7c6baf",
        alt: "The coat photographed in studio with a hand in the pocket",
      },
    ],
    description:
      "Cut from double-faced wool with the seams left raw and pressed flat, so the coat is the same weight inside as out. It falls in a single unbroken line from shoulder to hem.",
    details: [
      { label: "Fabric", value: "100% double-faced virgin wool." },
      { label: "Fit", value: "Straight, slightly oversized, unlined." },
      { label: "Care", value: "Dry clean only." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "wide-leg-trouser",
    name: "Wide Leg Trouser",
    price: 240,
    collection: "soft-structure",
    colour: "Bone",
    colourHex: "#e7e0d3",
    material: "Wool crepe",
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    images: [
      {
        id: "photo-1632282005753-29f80ed13c93",
        alt: "Bone wide-leg trousers worn with a cream knit, seated",
      },
      {
        id: "photo-1668952135120-7d997b1b3778",
        alt: "The trousers worn with the matching jacket, leaning against a wall",
      },
      {
        id: "photo-1627130697816-4d71dbfe6a5b",
        alt: "The trousers worn with a white shirt beside a brown wall",
      },
    ],
    description:
      "A high waist, a deep pleat and a leg that falls straight to the floor. Wool crepe keeps the line sharp through a long day and hangs without clinging.",
    details: [
      { label: "Fabric", value: "96% wool crepe, 4% elastane." },
      { label: "Fit", value: "High rise, wide leg. Inside leg 82cm in a size M." },
      { label: "Care", value: "Dry clean, or air and steam between wears." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "relaxed-blazer",
    name: "Relaxed Blazer",
    price: 390,
    collection: "soft-structure",
    colour: "Camel",
    colourHex: "#b0855c",
    material: "Wool crepe",
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        id: "photo-1668952135120-7d997b1b3778",
        alt: "Camel relaxed blazer worn with matching wide trousers",
      },
      {
        id: "photo-1659522761084-79196b64abe4",
        alt: "The blazer photographed in black and white, sleeves pushed up",
      },
      {
        id: "photo-1623421536280-fa8ae906ed1d",
        alt: "The back of the blazer seen over a white shirt",
      },
    ],
    description:
      "Unlined, unstructured and light enough to wear as a shirt. One button, patch pockets, and a shoulder that follows yours instead of the other way around.",
    details: [
      { label: "Fabric", value: "96% wool crepe, 4% elastane. Unlined." },
      { label: "Fit", value: "Relaxed, single breasted. Size down for a closer fit." },
      { label: "Care", value: "Dry clean." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "sleeveless-silk-shirt",
    name: "Sleeveless Silk Shirt",
    price: 190,
    collection: "soft-structure",
    colour: "Ivory",
    colourHex: "#f0eae0",
    material: "Sandwashed silk",
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        id: "photo-1770294758906-c8762abb2c8b",
        alt: "Ivory sleeveless silk shirt worn with the collar open",
      },
      {
        id: "photo-1605084198811-7a358b91dc15",
        alt: "The shirt worn open over a fine knit, seated on a wooden bench",
      },
      {
        id: "photo-1621341103818-01dada8c6ef8",
        alt: "Detail of the silk shirt cuff and a silver watch",
      },
    ],
    description:
      "Sandwashed silk with a dull, powdery surface, cut sleeveless with a deep armhole so it sits clean under a jacket. The buttons are corozo, dyed to match.",
    details: [
      { label: "Fabric", value: "100% sandwashed mulberry silk, 19 momme." },
      { label: "Fit", value: "Straight, boxy through the body." },
      { label: "Care", value: "Hand wash cold or dry clean. Dry flat, out of the sun." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "oversized-poplin-shirt",
    name: "Oversized Poplin Shirt",
    price: 180,
    collection: "soft-structure",
    colour: "White",
    colourHex: "#f7f6f3",
    material: "Cotton poplin",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1603252109303-2751441dd157",
        alt: "White poplin shirt on a wooden hanger against a pale wall",
      },
      {
        id: "photo-1621072156002-e2fccdc0b176",
        alt: "The shirt worn with sunglasses and dark trousers",
      },
      {
        id: "photo-1580682312385-e94d8de1cf3c",
        alt: "The shirt on a hanger, collar and placket in view",
      },
    ],
    description:
      "Cotton poplin woven tight enough to hold its shape, cut long in the body and low in the armhole. Worn open, tucked, or buttoned to the throat.",
    details: [
      { label: "Fabric", value: "100% long-staple cotton poplin, 120gsm." },
      { label: "Fit", value: "Oversized. One size up reads deliberately loose." },
      { label: "Care", value: "Machine wash 30°C, iron damp." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "merino-crew",
    name: "Merino Crew",
    price: 160,
    collection: "warm-ground",
    colour: "Oat",
    colourHex: "#d9cfc0",
    material: "Extra-fine merino",
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    images: [
      {
        id: "photo-1766056278792-d5b15656b7e8",
        alt: "Oat merino crew neck worn with matching trousers",
      },
      {
        id: "photo-1542219550-2da790bf52e9",
        alt: "Folded merino knits stacked in oat, grey and brown",
      },
      {
        id: "photo-1625899845678-3fad6a4a1846",
        alt: "The knit photographed flat with leather sandals on linen",
      },
    ],
    description:
      "Knitted from extra-fine merino in a gauge fine enough to wear under a coat and warm enough not to need one indoors. The neck is finished by hand so it keeps its shape.",
    details: [
      { label: "Fabric", value: "100% extra-fine merino wool, mulesing-free." },
      { label: "Fit", value: "Regular, straight through the body." },
      { label: "Care", value: "Hand wash cold, dry flat. Never hang." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "ribbed-wool-knit",
    name: "Ribbed Wool Knit",
    price: 210,
    collection: "warm-ground",
    colour: "Ochre",
    colourHex: "#b9843f",
    material: "Lambswool rib",
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1571513800374-df1bbe650e56",
        alt: "Ochre ribbed knit worn holding a dried flower",
      },
      {
        id: "photo-1557303696-f0a415dc1b3e",
        alt: "Detail of the ribbed knit in ochre wool",
      },
      {
        id: "photo-1773747203069-50170091264e",
        alt: "Ochre yarn on metal needles, mid-knit",
      },
    ],
    description:
      "A heavy rib in lambswool, knitted in one piece so there are no side seams. The ochre is dyed in small lots, so no two are quite the same.",
    details: [
      { label: "Fabric", value: "100% lambswool, 7-gauge rib." },
      { label: "Fit", value: "Boxy and cropped at the hip." },
      { label: "Care", value: "Hand wash cold, dry flat." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "brushed-scarf",
    name: "Brushed Scarf",
    price: 120,
    collection: "warm-ground",
    colour: "Stone",
    colourHex: "#b9b4a9",
    material: "Brushed lambswool",
    sizes: ["One size"],
    images: [
      {
        id: "photo-1554967651-3997ad1c43b0",
        alt: "Stone brushed wool scarf folded with dried flowers",
      },
      {
        id: "photo-1666112514265-a432cd607ce1",
        alt: "Detail of the brushed wool surface",
      },
      {
        id: "photo-1666112514180-193096c14938",
        alt: "The scarf photographed flat against paper",
      },
    ],
    description:
      "Woven wide and brushed on both sides until the surface goes soft and slightly uneven. Long enough to loop once and still hang to the knee.",
    details: [
      { label: "Fabric", value: "100% lambswool, brushed." },
      { label: "Size", value: "200 × 45cm." },
      { label: "Care", value: "Hand wash cold, dry flat." },
      { label: "Made in", value: "Scotland." },
    ],
  },
  {
    slug: "cotton-jersey-tee",
    name: "Cotton Jersey Tee",
    price: 70,
    collection: "warm-ground",
    colour: "White",
    colourHex: "#f7f6f3",
    material: "Heavy cotton jersey",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1521572163474-6864f9cf17ab",
        alt: "White heavy cotton tee worn with dark trousers",
      },
      {
        id: "photo-1651761179569-4ba2aa054997",
        alt: "The tee photographed flat on a white background",
      },
      {
        id: "photo-1622445275463-afa2ab738c34",
        alt: "The tee worn outdoors, sleeves slightly rolled",
      },
    ],
    description:
      "A 240gsm jersey with a dry hand and a neckline that stays put. Cut a little wider at the shoulder than a standard tee, so it hangs instead of clinging.",
    details: [
      { label: "Fabric", value: "100% organic cotton jersey, 240gsm." },
      { label: "Fit", value: "Relaxed. True to size for a loose fit." },
      { label: "Care", value: "Machine wash 30°C, tumble dry low." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "loopback-sweatshirt",
    name: "Loopback Sweatshirt",
    price: 140,
    collection: "warm-ground",
    colour: "Ink",
    colourHex: "#1f1d1a",
    material: "Loopback cotton",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        id: "photo-1578681994506-b8f463449011",
        alt: "Ink loopback sweatshirt worn with dark trousers",
      },
      {
        id: "photo-1620799140408-edc6dcb6d633",
        alt: "The sweatshirt photographed flat, sleeves out",
      },
      {
        id: "photo-1618354691373-d851c5c3a990",
        alt: "The sweatshirt on a hanger against a pale wall",
      },
    ],
    description:
      "Loopback cotton, knitted in Portugal and washed once so it will not shrink away from you. Ribbed cuffs, a set-in sleeve, and no branding anywhere.",
    details: [
      { label: "Fabric", value: "100% organic cotton loopback, 400gsm." },
      { label: "Fit", value: "Regular, straight hem." },
      { label: "Care", value: "Machine wash 30°C, dry flat." },
      { label: "Made in", value: "Portugal." },
    ],
  },
  {
    slug: "leather-tote",
    name: "Leather Tote",
    price: 340,
    collection: "warm-ground",
    colour: "Tan",
    colourHex: "#a9764a",
    material: "Vegetable-tanned leather",
    sizes: ["One size"],
    isNew: true,
    images: [
      {
        id: "photo-1760624294582-5341f33f9fa4",
        alt: "Three leather totes in tan, sand and clay on stands",
      },
      {
        id: "photo-1624687943971-e86af76d57de",
        alt: "Tan leather tote with rolled handles on a pale table",
      },
      {
        id: "photo-1637759292654-a12cb2be085e",
        alt: "Detail of the vegetable-tanned leather and its grain",
      },
    ],
    description:
      "One piece of vegetable-tanned leather, folded and stitched at the sides, with handles long enough to go over a coat. It will darken where you hold it.",
    details: [
      { label: "Material", value: "Vegetable-tanned full-grain leather from Tuscany." },
      { label: "Size", value: "38 × 30 × 14cm. Handle drop 24cm." },
      { label: "Care", value: "Wipe with a dry cloth. Condition once a year." },
      { label: "Made in", value: "Italy." },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCollection(id: CollectionId) {
  return collections.find((collection) => collection.id === id);
}

export function relatedProducts(product: Product, limit = 4) {
  const same = products.filter(
    (item) => item.collection === product.collection && item.slug !== product.slug,
  );
  const rest = products.filter(
    (item) => item.collection !== product.collection && item.slug !== product.slug,
  );
  return [...same, ...rest].slice(0, limit);
}

export const sizes = ["XS", "S", "M", "L", "XL", "One size"];

export const colours = Array.from(
  new Map(products.map((product) => [product.colour, product.colourHex])).entries(),
).map(([name, hex]) => ({ name, hex }));

export const newArrivals = products.filter((product) => product.isNew).slice(0, 4);
