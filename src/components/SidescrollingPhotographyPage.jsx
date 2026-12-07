import SidescrollingPhotoGallery from "./SidescrollingPhotoGallery";

const BASE =
  "https://jackweaklyportfolio.s3.us-east-2.amazonaws.com/New+Portfolio";

const puppetTheater = [...Array.from({ length: 10 }, (_, i) => i + 39), ...Array.from({ length: 38 }, (_, i) => i + 1)].map((n) => ({
  src: `${BASE}/Puppet+Theater/${n}.png`,
  alt: `Puppet Theater ${n}`,
}));

// Newest images (30 to 43) are shown first, then 1 to 24.
const shellCorpOrder = [...Array.from({ length: 14 }, (_, i) => i + 30), ...Array.from({ length: 24 }, (_, i) => i + 1)];
const shellCorp = shellCorpOrder.map((n) => ({
  src: `${BASE}/Shell+Corp/${n}.png`,
  alt: `Shell Corp ${n}`,
}));

const roseInGoodFaith = Array.from({ length: 8 }, (_, i) => ({
  src: `${BASE}/Rose+In+Good+Faith/${i + 1}.png`,
  alt: `Rose In Good Faith ${i + 1}`,
}));

// Newest images (18 to 20) are shown first, then the original 1 to 17.
const elizabethBayOrder = [
  18, 19, 20,
  ...Array.from({ length: 17 }, (_, i) => i + 1),
];
const elizabethBay = elizabethBayOrder.map((n) => ({
  src: `${BASE}/Elizabeth+Bay/${n}.png`,
  alt: `Elizabeth Bay ${n}`,
}));

export default function EcomPhotographs() {
  return (
    <div>
      <h2 className="text-4xl font-semibold mb-6 ml-2">Cut And Sew</h2>

      <h4 className="text-xl font-semibold mb-4 ml-2">Puppet Theater</h4>
      <SidescrollingPhotoGallery photos={puppetTheater} client="puppetTheater" />

      <h4 className="text-xl font-semibold mb-4 ml-2">Shell Corp.</h4>
      <SidescrollingPhotoGallery photos={shellCorp} client="shellCorp" />

      <h4 className="text-xl font-semibold mb-4 ml-2">Rose In Good Faith</h4>
      <SidescrollingPhotoGallery photos={roseInGoodFaith} client="roseInGoodFaith" />

      <h4 className="text-xl font-semibold mb-4 ml-2">Elizabeth Bay ltd.</h4>
      <SidescrollingPhotoGallery photos={elizabethBay} client="elizabethBay" />
    </div>
  );
}
