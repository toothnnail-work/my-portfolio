import { useEffect, useState } from "react";
import { CLIENTS, findPiece } from "../data/projects";

// Small cache so each store product is fetched once per visit.
const productCache = {};

async function loadStoreImages(store, handles) {
  const all = [];
  for (const handle of handles) {
    const key = `${store}/${handle}`;
    if (!productCache[key]) {
      productCache[key] = fetch(`${store}/products/${handle}.js`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
    }
    const product = await productCache[key];
    if (product && product.images) {
      product.images.forEach((src) => {
        const url = src.startsWith("//") ? `https:${src}` : src;
        all.push({ src: url, thumb: `${url}${url.includes("?") ? "&" : "?"}width=240`, alt: product.title });
      });
    }
  }
  return all;
}

export default function ProjectModal({ photos, index, client, onClose, onPrev, onNext }) {
  const photo = photos[index];
  const info = client ? CLIENTS[client] : null;
  const piece = client ? findPiece(client, photo.n) : null;

  // Every image of this piece from projects.js, even ones not shown in the row
  const pieceShots = piece
    ? piece.images.map((n) => {
        const src = photo.src.replace(/\/\d+(\.\w+)$/, `/${n}$1`);
        return { src, thumb: src, alt: `${piece.title} ${n}` };
      })
    : [];

  const [storeShots, setStoreShots] = useState([]);
  const [main, setMain] = useState(photo.src);

  useEffect(() => {
    setMain(photo.src);
  }, [photo.src]);

  useEffect(() => {
    let live = true;
    setStoreShots([]);
    if (piece && piece.handles && info && info.store) {
      loadStoreImages(info.store, piece.handles).then((shots) => {
        if (live) setStoreShots(shots.slice(0, 12));
      });
    }
    return () => {
      live = false;
    };
  }, [piece && piece.title, client]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  const thumbs = [...pieceShots, ...storeShots];
  const storeLink =
    piece && piece.handles && info && info.store ? `${info.store}/products/${piece.handles[0]}` : null;

  return (
    <div
      className="fixed top-0 left-0 w-full h-[100dvh] z-50 bg-white bg-opacity-95 flex items-center justify-center px-2 pt-16 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:p-6"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-6xl max-h-[calc(100dvh-5rem)] md:max-h-[95vh] overflow-y-auto md:overflow-hidden rounded-lg shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* main image */}
        <div className="relative md:w-3/5 bg-neutral-50 flex items-center justify-center">
          <img
            src={main}
            alt={photo.alt}
            className="max-h-[60vh] md:max-h-[90vh] w-auto object-contain"
          />
          <button
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-0 top-1/2 -translate-y-1/2 px-4 py-6 text-3xl text-neutral-500 hover:text-black"
          >
            ‹
          </button>
          <button
            onClick={onNext}
            aria-label="Next image"
            className="absolute right-0 top-1/2 -translate-y-1/2 px-4 py-6 text-3xl text-neutral-500 hover:text-black"
          >
            ›
          </button>
        </div>

        {/* details */}
        <div className="md:w-2/5 p-5 pb-10 md:p-7 md:overflow-y-auto md:max-h-[90vh] text-sm leading-relaxed">
          <button
            onClick={onClose}
            aria-label="Close"
            className="fixed md:absolute top-3 right-3 md:right-4 z-[60] w-12 h-12 md:w-auto md:h-auto flex items-center justify-center rounded-full bg-white shadow-md md:shadow-none md:bg-transparent text-xl text-neutral-700 md:text-neutral-500 hover:text-black"
          >
            ✕
          </button>

          {info && (
            <p className="uppercase tracking-wide text-xs text-neutral-500 mb-1">
              {info.name} · {info.title} · {info.years}
            </p>
          )}
          <h3 className="text-2xl font-semibold mb-3 pr-6">
            {piece ? piece.title : info ? info.name : photo.alt}
          </h3>

          {info && (
            <p className="mb-3">
              <span className="font-semibold">My role: </span>
              {info.role}.
            </p>
          )}
          {piece && piece.note && <p className="mb-3">{piece.note}</p>}
          {info && <p className="mb-4 text-neutral-600">{info.summary}</p>}

          {thumbs.length > 1 && (
            <>
              <p className="uppercase tracking-wide text-xs text-neutral-500 mb-2">More of this piece</p>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {thumbs.map((t, i) => (
                  <img
                    key={t.src + i}
                    src={t.thumb}
                    alt={t.alt}
                    loading="lazy"
                    decoding="async"
                    onClick={() => setMain(t.src)}
                    className={`aspect-square object-cover rounded cursor-pointer border ${
                      main === t.src ? "border-black" : "border-transparent hover:border-neutral-300"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {storeLink && (
            <a
              href={storeLink}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-3 underline text-neutral-700 hover:text-black"
            >
              See it on the store
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
