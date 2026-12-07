import SidescrollingPhotoGallery from "./SidescrollingPhotoGallery";

const BASE =
  "https://jackweaklyportfolio.s3.us-east-2.amazonaws.com/New+Portfolio";

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// Each client is split into groups. "images" are the file numbers in that
// client's S3 folder, in the order they show. "subtitle" is optional.
const CLIENT_GROUPS = [
  {
    client: "puppetTheater",
    name: "Puppet Theater",
    folder: "Puppet+Theater",
    groups: [
      { name: "Act V", images: range(39, 48) },
      { name: "Act IV", subtitle: "L'amour Est Bleu", images: [1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20, 25, 26, 27] },
      { name: "Act III", images: [4, 5, 13, 14, 30, 31, 32, 33, 34, 35, 36, 37, 38] },
      { name: "Past Designs", images: [21, 22, 23, 24, 28, 29] },
    ],
  },
  {
    client: "shellCorp",
    name: "Shell Corp.",
    folder: "Shell+Corp",
    groups: [
      { name: "Unlucky's Casino", subtitle: "Fall 2026", images: [37, 38, 39, 40, 41, 42, 31, 32, 33, 34, 35, 36, 30, 43, 29] },
      { name: "All Nighters", subtitle: "FW 2025", images: range(1, 6) },
      { name: "Brick City Masons", subtitle: "Summer 2026", images: [...range(7, 10), 19, 20, ...range(21, 24)] },
      { name: "Past Designs", images: [...range(11, 18), ...range(25, 28)] },
    ],
  },
  {
    client: "roseInGoodFaith",
    name: "Rose In Good Faith",
    folder: "Rose+In+Good+Faith",
    groups: [{ name: "Collaborations", images: range(1, 8) }],
  },
  {
    client: "elizabethBay",
    name: "Elizabeth Bay Ltd.",
    folder: "Elizabeth+Bay",
    groups: [
      { name: "Sailor Set", images: [18, 19, 20] },
      { name: "Love Languages Collection", images: range(11, 17) },
      { name: "Past Designs", images: range(1, 10) },
    ],
  },
];

function SubGroup({ client, folder, label, group }) {
  const photos = group.images.map((n) => ({
    src: `${BASE}/${folder}/${n}.png`,
    alt: `${label} ${group.name} ${n}`,
  }));
  return (
    <div className="snap-start flex-shrink-0 border border-lime-400 dark:border-white rounded-2xl p-3">
      <h5 className="text-lg font-semibold mb-3 whitespace-nowrap">
        {group.name}
        {group.subtitle && (
          <span className="font-normal text-neutral-500 dark:text-neutral-300">, {group.subtitle}</span>
        )}
      </h5>
      <SidescrollingPhotoGallery photos={photos} client={client} inline />
    </div>
  );
}

// Each client is one row. The row scrolls sideways and snaps to the start
// of each collection box.
export default function EcomPhotographs() {
  return (
    <div className="min-w-0">
      <h2 className="text-4xl font-semibold mb-6 ml-2">Cut And Sew</h2>
      {CLIENT_GROUPS.map((c) => (
        <div key={c.client} className="mb-6 min-w-0">
          <h4 className="text-xl font-semibold mb-4 ml-2">{c.name}</h4>
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-2 px-2 pb-4 min-w-0">
            {c.groups.map((g) => (
              <SubGroup key={g.name} client={c.client} folder={c.folder} label={c.name} group={g} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
