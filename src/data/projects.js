// Project details shown in the pop out window when someone clicks an image.
// To add or fix a piece: find its client below, then list the image numbers
// (the file names in the S3 folder) that show that piece. "store" and
// "handles" pull extra product photos from the brand's Shopify store.

const FULL_ROLE =
  "Concept, graphic design, storytelling, tech packs, sampling edits and production";

export const CLIENTS = {
  puppetTheater: {
    name: "Puppet Theater",
    title: "Head of Marketing - Key Product Designer",
    years: "2024 to now",
    role: FULL_ROLE,
    summary:
      "Luxury unisex streetwear label. I design garments and graphics, write the tech packs, run sampling and production with the factory, and present the line to buyers at Paris Fashion Week.",
    store: "https://puppet-theater.com",
  },
  shellCorp: {
    name: "Shell Corp.",
    title: "Lead Designer",
    years: "2024 to now",
    role: FULL_ROLE,
    summary:
      "Los Angeles menswear label. I design every garment and graphic, with drops of 2 to 4 styles about every two weeks. Popular pieces sell out within an hour.",
    store: "https://theshellcorp.com",
  },
  roseInGoodFaith: {
    name: "Rose In Good Faith",
    title: "Freelance Designer",
    years: "2025",
    role: FULL_ROLE,
    summary:
      "Designed the 25th anniversary InuYasha collaboration and co-developed the Blinker Fluid rain shell jacket.",
  },
  elizabethBay: {
    name: "Elizabeth Bay Ltd.",
    title: "Garment Designer",
    years: "2024 to now",
    role: FULL_ROLE,
    summary:
      "Womenswear label. The sailor set helped land the brand on Milano Fashion World's emerging brands to watch.",
  },
  pleasures: {
    name: "Pleasures Now",
    title: "Freelance Designer",
    years: "2024 to now",
    role: "Graphic design. The Pleasures team handles tech packs and production.",
    summary:
      "I pitch seasonal graphic collections to the Pleasures design team. About five designs sell per pitch, and the first are in production for FW26.",
  },
};

export const PIECES = [
  // Shell Corp: Unlucky's Casino
  { client: "shellCorp", title: "Unlucky's Reversible Souvenir Jacket", images: [37, 38, 39, 40], handles: ["unluckys-reversible-souvenir-jacket"],
    note: "Hero piece of the Unlucky's Casino collection. Fully reversible: a red side with a gold embroidered winged tiger and casino script, and a black side with tonal Push Your Luck embroidery and the Shell Corp crest." },
  { client: "shellCorp", title: "Almost Famous Hat", images: [41, 42], handles: ["almost-famous-hat"],
    note: "Black cotton twill dad hat with a tonal 777 behind the front embroidery and a cotton cigarette loop on the side." },
  { client: "shellCorp", title: "Hot Hand Polo", images: [31, 32, 33, 34], handles: ["hot-hand-polo-domino", "hot-hand-polo-wine-and-cream"],
    note: "6 gauge cotton jacquard knit. I reworked the pattern so the hand graphic held up in the knit, and adjusted the measurements for an athletic build." },
  { client: "shellCorp", title: "The Perfect Dress Shirt V2 and Three Roses Tie Clip", images: [35, 36], handles: ["the-perfect-dress-shirt-v2-white", "three-roses-tie-clip"] },
  { client: "shellCorp", title: "Fixer 4.0 Pant", images: [30, 43], handles: ["fixer-4-0-pant-black", "fixer-4-0-pant-navy"],
    note: "Relaxed straight leg in a cotton, nylon and spandex blend, with concealed waistband adjusters, a snake belt loop chain and a different slogan embroidered on each fly." },
  { client: "shellCorp", title: "Double Down RFA Swim Shorts", images: [29], handles: ["double-down-swim-shorts"] },
  { client: "shellCorp", title: "The Perfect Dress Shirt V2", images: [25, 26], handles: ["the-perfect-dress-shirt-v2-white"] },
  { client: "shellCorp", title: "Diamond Back Button Up", images: [27, 28], handles: ["diamond-back-shortsleeve-shirt"] },

  // Shell Corp: All Nighters
  { client: "shellCorp", title: "Night Owl Jacket, Red Wine", images: [1, 2], handles: ["night-owl-vegan-leather-jacket-wine-red"] },
  { client: "shellCorp", title: "Night Owl Jacket V2, Midnight Green", images: [3, 4], handles: ["night-owl-jacket-v2-midnight-green"] },
  { client: "shellCorp", title: "Last Call Full Zip", images: [5, 6], handles: ["last-call-funnel-zip-concrete", "last-call-funnel-zip-black-out"] },

  // Shell Corp: Brick City Masons
  { client: "shellCorp", title: "BCM Owner's Jacket", images: [7, 8, 9, 10], handles: ["bcm-owners-jacket-navy-and-slate", "bcm-owners-jacket-black-and-crimson"] },
  { client: "shellCorp", title: "Masons Hat", images: [19, 20] },
  { client: "shellCorp", title: "BCM Knit Jersey", images: [21, 22, 23, 24], handles: ["bcm-warmup-tank-cream", "bcm-warmup-tank-black"] },

  // Shell Corp: Past Designs (no store links)
  { client: "shellCorp", title: "Drifter Scorpion Jacket", images: [11, 12] },
  { client: "shellCorp", title: "Pegasus Drifter Jacket", images: [13, 14] },
  { client: "shellCorp", title: "Drifter Button Up", images: [15, 16] },
  { client: "shellCorp", title: "Drifter Denim", images: [17, 18] },

  // Puppet Theater: Act V (not on the store yet, so no handles)
  { client: "puppetTheater", title: "Final Enchantment Punk Tee", images: [39, 40] },
  { client: "puppetTheater", title: "Crest Reversible Sweatshirt", images: [41, 42] },
  { client: "puppetTheater", title: "Scarecrow Jersey", images: [43, 44] },
  { client: "puppetTheater", title: "Suspension of Disbelief Long Sleeve", images: [45, 46] },
  { client: "puppetTheater", title: "It Takes a Dojo Punk Tee", images: [47, 48] },

  // Puppet Theater: Act IV
  { client: "puppetTheater", title: "Hanzi Assemblage Longsleeve", images: [1, 2, 3], handles: ["hanzi-assemblage-longsleeve"] },
  { client: "puppetTheater", title: "Puppet Technologies Punk Tee", images: [6, 7, 8], handles: ["puppet-technologies-punk-tee"] },
  { client: "puppetTheater", title: "Euro Workers Jacket", images: [9, 10, 11, 12], handles: ["euro-workers-jacket"] },
  { client: "puppetTheater", title: "Puppet Video Punk Tee", images: [15, 16], handles: ["puppet-video-punk-tee"] },
  { client: "puppetTheater", title: "Slashed Sweat Short", images: [17, 18, 19, 20], handles: ["slashed-sweat-short"] },
  { client: "puppetTheater", title: "Flared Bondage Work Trouser", images: [25, 26, 27], handles: ["flared-bondage-work-trouser"],
    note: "Branded hardware, asymmetric pockets with tonal embroidery, contrast belt loops, a side welt zip pocket, a snap bandolier strap and an internal toggle that takes the fit from straight to flared." },

  // Puppet Theater: Act III
  { client: "puppetTheater", title: "Custodian Work Shirt", images: [4, 5], handles: ["custodian-work-shirt"] },
  { client: "puppetTheater", title: "Technician Cap in Washed Blue", images: [13, 14], handles: ["technician-cap-in-washed-blue"] },
  { client: "puppetTheater", title: "All Drama Panel Tee", images: [30, 31], handles: ["all-drama-panel-tee"] },
  { client: "puppetTheater", title: "Dreamland Longsleeve", images: [32, 33, 34], handles: ["dreamland-longsleeve"] },
  { client: "puppetTheater", title: "Punk Wash Sweatsuit", images: [35, 36], handles: ["punk-wash-sweatsuit-top", "punk-wash-sweatsuit-bottom"] },
  { client: "puppetTheater", title: "Gruppo Teatro Punk Tee", images: [37, 38], handles: ["gruppo-teatro-cropped-tee"] },

  // Puppet Theater: Past Designs (older drops)
  { client: "puppetTheater", title: "Piped Lux Club Shorts", images: [21, 22, 23, 24], handles: ["piped-lux-club-shorts-black", "piped-lux-club-shorts-white"] },

  // Puppet Theater: Past Designs (no store links)
  { client: "puppetTheater", title: "Pseudo Graffiti Ringer Tee", images: [28, 29] },

  // Elizabeth Bay
  { client: "elizabethBay", title: "Sailor Set", images: [18, 19, 20],
    note: "The nautical set that helped land the brand on Milano Fashion World's emerging brands to watch." },
  { client: "elizabethBay", title: "Notebook Longsleeve", images: [11, 12] },
  { client: "elizabethBay", title: "Physical Touch Tee and Shorts", images: [13, 14, 15] },
  { client: "elizabethBay", title: "Quality Time Tee", images: [16, 17] },
  { client: "elizabethBay", title: "Late Checkout Set", images: [1, 2, 3, 4] },
  { client: "elizabethBay", title: "The Perfect Airport Set", images: [5, 6, 7, 8, 9, 10] },

  // Rose In Good Faith
  { client: "roseInGoodFaith", title: "InuYasha 25th Anniversary Collaboration", images: [1, 2, 3, 4, 5] },
];

export function findPiece(client, n) {
  return PIECES.find((p) => p.client === client && p.images.includes(n)) || null;
}
