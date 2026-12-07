import { useState, useCallback } from "react";
import ProjectModal from "./ProjectModal";

export default function SidescrollingPhotoGallery({ photos, client, inline = false }) {
  const [activeIndex, setActiveIndex] = useState(null);

  // Image number in the S3 folder, used to look up the piece in projects.js
  const items = photos.map((p) => ({
    ...p,
    n: p.n ?? Number((p.src.match(/\/(\d+)\.\w+$/) || [])[1]),
  }));

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % items.length),
    [items.length],
  );
  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + items.length) % items.length),
    [items.length],
  );

  return (
    <>
      {/* horizontal gallery; "inline" lets a parent row do the scrolling */}
      <div className={inline ? "flex gap-2" : "ml-2 flex overflow-x-auto gap-2 pb-4"}>
        {items.map((photo, index) => (
          <img
            key={index}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            onClick={() => setActiveIndex(index)}
            className="h-64 w-[198px] object-cover rounded-lg shadow-md cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0"
          />
        ))}
      </div>

      {activeIndex !== null && (
        <ProjectModal
          photos={items}
          index={activeIndex}
          client={client}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}
    </>
  );
}
