import SidescrollingPhotoGallery from "./SidescrollingPhotoGallery";
import { CLIENTS } from "../data/projects";

const BASE =
  "https://jackweaklyportfolio.s3.us-east-2.amazonaws.com/New+Portfolio";

const pleasuresNow = Array.from({ length: 4 }, (_, i) => ({
  src: `${BASE}/Pleasures+Now/${i + 1}.png`,
  alt: `Pleasures Now ${i + 1}`,
}));

export default function PleasuresNowPage() {
  return (
    <div>
      <h2 className="text-4xl font-semibold ml-2">Pleasures Now</h2>
      <p className="text-lg text-neutral-500 dark:text-neutral-300 ml-2 mt-1 mb-6">{CLIENTS.pleasures.title}</p>
      <SidescrollingPhotoGallery photos={pleasuresNow} client="pleasures" />
    </div>
  );
}
