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
    store: "https://elizabethbay.com",
  },
  pleasures: {
    name: "Pleasures Now",
    title: "Freelance Designer",
    years: "2024 to now",
    role: "Graphic design. The Pleasures team handles tech packs and production.",
    summary:
      "I pitch seasonal graphic collections to the Pleasures design team. About five designs sell per pitch, and the first were produced for FW26.",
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
  { client: "shellCorp", title: "The Perfect Dress Shirt V2", images: [36, 35, 26, 25], handles: ["the-perfect-dress-shirt-v2-white"] },
  { client: "shellCorp", title: "Fixer 4.0 Pant", images: [30, 43], handles: ["fixer-4-0-pant-black", "fixer-4-0-pant-navy"],
    note: "Relaxed straight leg in a cotton, nylon and spandex blend, with concealed waistband adjusters, a snake belt loop chain and a different slogan embroidered on each fly." },
  { client: "shellCorp", title: "Double Down RFA Swim Shorts", images: [29], handles: ["double-down-swim-shorts"] },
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
  { client: "puppetTheater", title: "Hanzi Assemblage Longsleeve", images: [1, 2, 3], handles: ["hanzi-assemblage-longsleeve"],
    note: "Built to look like two garments taken apart and repaired as one. The artwork is repurposed from vintage West Coast punk flyers, printed at the chest and sleeve, and a light wash adds a few months of wear before it ever ships." },
  { client: "puppetTheater", title: "Puppet Technologies Punk Tee", images: [6, 7, 8], handles: ["puppet-technologies-punk-tee"],
    note: "Company merch for Puppet Technologies. Boxy, cropped and cap sleeved, with a heavy wash that fakes years of wear, then distressed and finished by hand." },
  { client: "puppetTheater", title: "Euro Workers Jacket", images: [9, 10, 11, 12], handles: ["euro-workers-jacket"],
    note: "Our luxury take on the Carhartt work jacket. Branded two way zip and hardware, a reinforced contrast collar, embroidered branding at the chest, and an adjustable bondage strap across the back to set the fit." },
  { client: "puppetTheater", title: "Puppet Video Punk Tee", images: [15, 16], handles: ["puppet-video-punk-tee"],
    note: "The Puppet Video logo on our boxy, cropped punk tee. Washed until it looks like it lived behind a rental counter, then distressed by hand." },
  { client: "puppetTheater", title: "Slashed Sweat Short", images: [17, 18, 19, 20], handles: ["slashed-sweat-short"],
    note: "Seven artwork patches, each printed on its own piece of cotton and sewn on one at a time. Heavyweight French terry, slash pockets, and a hem that lands just below the knee." },
  { client: "puppetTheater", title: "Flared Bondage Work Trouser", images: [25, 26, 27], handles: ["flared-bondage-work-trouser"],
    note: "Straight leg until you cinch it. Branded bondage straps and elastic toggles at the knee pull it into a full flare. Heavy duty cotton, branded hardware, asymmetric rear pockets, contrast panels and a zip pocket at the waist." },

  // Puppet Theater: Act III
  { client: "puppetTheater", title: "Custodian Work Shirt", images: [4, 5], handles: ["custodian-work-shirt"],
    note: "The work shirt, worn day in and day out until it has a personality. A heavy wash and dye effect skip the years of wear. Boxy and cropped, with CUSTODIAN patches and embroidery up front." },
  { client: "puppetTheater", title: "Technician Cap in Washed Blue", images: [13, 14], handles: ["technician-cap-in-washed-blue"],
    note: "Puppet Theater's take on corporate merch. An old dad cap with tech logos and Custodian iconography, washed hard and distressed by hand." },
  { client: "puppetTheater", title: "All Drama Panel Tee", images: [30, 31], handles: ["all-drama-panel-tee"],
    note: "A twist on the classic tee. An extra panel between body and sleeve gives it a more natural shape, and the unfinished hem rolls a little on its own." },
  { client: "puppetTheater", title: "Dreamland Longsleeve", images: [32, 33, 34], handles: ["dreamland-longsleeve"],
    note: "Artwork at the chest, both sleeves and the back. Boxy fit with a split hem and a slightly longer back." },
  { client: "puppetTheater", title: "Punk Wash Sweatsuit", images: [35, 36], handles: ["punk-wash-sweatsuit-top", "punk-wash-sweatsuit-bottom"],
    note: "Inspired by sports culture and the trouble that tends to follow it. Allover leopard French terry with a velvet tuxedo stripe running hood to wrist." },
  { client: "puppetTheater", title: "Gruppo Teatro Punk Tee", images: [37, 38], handles: ["gruppo-teatro-cropped-tee"],
    note: "The Puppet Theater cross, front and back, in a crack print that looks old on day one. Ash, boxy and cropped, distressed by hand." },

  // Puppet Theater: Past Designs (older drops)
  { client: "puppetTheater", title: "Piped Lux Club Shorts", images: [21, 22, 23, 24], handles: ["piped-lux-club-shorts-black", "piped-lux-club-shorts-white"],
    note: "A luxury gym short. Mesh lined, contrast piped, heavy drawstrings, and logos that match the NRG jersey so the kit mixes home and away." },

  // Puppet Theater: Past Designs (no store links)
  { client: "puppetTheater", title: "Pseudo Graffiti Ringer Tee", images: [28, 29] },

  // Elizabeth Bay
  { client: "elizabethBay", title: "Sailor Set", images: [18, 19, 20], handles: ["sailor-set-top", "sailor-set-bottom"],
    note: "For lounging on deck and causing a scene at the marina. 100% cotton and questionably seaworthy. The set that landed the brand on Milano Fashion World's emerging brands to watch." },
  { client: "elizabethBay", title: "Words of Affirmation Notebook Tee", images: [11, 12], handles: ["words-of-affirmation-notebook-tee"],
    note: "A wearable love letter. Slim fit, three quarter sleeves and an allover notebook page graphic." },
  { client: "elizabethBay", title: "Physical Touch Tee and Shorts", images: [13, 14, 15], handles: ["physical-touch-tee-1", "physical-touch-shorts-1"],
    note: "The tee says Be Mine from at least a foot away. The shorts say you can look, but you can't touch. Boxy slub cotton on top, fitted stretch cotton at a cheeky length below." },
  { client: "elizabethBay", title: "Quality Time Tee", images: [16, 17], handles: ["cutout-ribbon-fitted-tee-chocolate-cherry"],
    note: "Slim fit with cutouts at both shoulders and one hip, each tied with an adjustable ribbon." },
  { client: "elizabethBay", title: "Late Checkout Set", images: [1, 2, 3, 4],
    note: "Plaid bloomers with lace trim and pockets, and a top to match. Made for staying in a little longer." },
  { client: "elizabethBay", title: "The Perfect Airport Set", images: [5, 6, 7, 8, 9, 10],
    note: "Made for main character travel, whatever your boarding group. Heavyweight, pre distressed cotton with a custom Pont Neuf print, a vintage wash and embroidery along the cuff seam." },

  // Rose In Good Faith
  { client: "roseInGoodFaith", title: "InuYasha 25th Anniversary Collaboration", images: [1, 2, 3, 4, 5] },
];

export function findPiece(client, n) {
  return PIECES.find((p) => p.client === client && p.images.includes(n)) || null;
}
