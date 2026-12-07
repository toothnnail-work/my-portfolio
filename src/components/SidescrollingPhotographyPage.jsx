import SidescrollingPhotoGallery from "./SidescrollingPhotoGallery";
import { CLIENTS } from "../data/projects";

const BASE =
  "https://jackweaklyportfolio.s3.us-east-2.amazonaws.com/New+Portfolio";

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// Each client is split into groups. "images" are the file numbers in that
// client's S3 folder, in the order they show. "subtitle" is optional.
// Shell Corp and Puppet Theater show one image per piece, alternating
// flatlay and on body (or a detail shot when there is no on body photo).
// Clicking opens every image of that piece listed in projects.js.
export const CLIENT_GROUPS = [
  {
    client: "puppetTheater",
    name: "Puppet Theater",
    folder: "Puppet+Theater",
    groups: [
      { name: "Act V", images: range(39, 48) },
      { name: "Act IV", subtitle: "L'amour Est Bleu", images: [1, 8, 9, 16, 17, 27] },
      { name: "Act III", images: [4, 14, 30, 34, 35, 38] },
      { name: "Past Designs", images: [28, 22] },
    ],
  },
  {
    client: "shellCorp",
    name: "Shell Corp.",
    folder: "Shell+Corp",
    groups: [
      { name: "Unlucky's Casino", subtitle: "Fall 2026", images: [37, 42, 31, 36, 25, 28, 29, 30] },
      { name: "All Nighters", subtitle: "FW 2025", images: [1, 4, 5] },
      { name: "Brick City Masons", subtitle: "Summer 2026", images: [7, 23, 19] },
      { name: "Past Designs", images: [11, 14, 15, 18] },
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

// One section per client: name, my title, then one row that scrolls
// sideways and snaps to the start of each collection box.
export default function ClientPage({ client }) {
  const c = CLIENT_GROUPS.find((x) => x.client === client);
  const info = CLIENTS[client];
  return (
    <div className="min-w-0">
      <h2 className="text-4xl font-semibold ml-2">{c.name}</h2>
      <p className="text-lg text-neutral-500 dark:text-neutral-300 ml-2 mt-1 mb-6">{info.title}</p>
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-2 px-2 pb-4 min-w-0">
        {c.groups.map((g) => (
          <SubGroup key={g.name} client={c.client} folder={c.folder} label={c.name} group={g} />
        ))}
      </div>
    </div>
  );
}
