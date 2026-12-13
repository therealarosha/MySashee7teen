import { HeartSvg } from "./HeartAtmosphere.jsx";
import { usePhotoLightbox } from "../context/PhotoModalContext.jsx";

/**
 * Subtle, low-opacity infinite looping photo strips along the very top & bottom
 * background edges so the solid 2-tone background stays completely clean and visible.
 * Clicking ANY passing photo enlarges it in the lightbox!
 */
export function AmbientPhotoFlow({ photos = [] }) {
  const { openPhoto } = usePhotoLightbox();

  const items =
    photos.length > 0
      ? photos
      : Array.from({ length: 8 }, (_, i) => ({
          id: i,
          src: null,
          caption: `our memory · ${String(i + 1).padStart(2, "0")} ♡`,
          date: "jan 1st · sweet 17"
        }));

  const loopItems = [...items, ...items];

  const handleTileClick = (e, item) => {
    e.stopPropagation();
    openPhoto({
      src: item.src,
      caption: item.caption || "our favorite memory ♡",
      date: item.date || "sweet 17"
    });
  };

  return (
    <div className="ambient-photo-flow">
      <div className="photo-flow-strip strip-top">
        <div className="photo-flow-track track-left">
          {loopItems.map((item, idx) => (
            <button
              type="button"
              className="flow-tile is-clickable"
              key={`top-${idx}`}
              onClick={(e) => handleTileClick(e, item)}
              title="Click to enlarge photo ♡"
            >
              {item.src ? (
                <img src={item.src} alt={item.caption || ""} loading="lazy" />
              ) : (
                <div className="flow-tile-ghost">
                  <HeartSvg size={14} outline />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="photo-flow-strip strip-bottom">
        <div className="photo-flow-track track-right">
          {loopItems.map((item, idx) => (
            <button
              type="button"
              className="flow-tile is-clickable"
              key={`bot-${idx}`}
              onClick={(e) => handleTileClick(e, item)}
              title="Click to enlarge photo ♡"
            >
              {item.src ? (
                <img src={item.src} alt={item.caption || ""} loading="lazy" />
              ) : (
                <div className="flow-tile-ghost">
                  <HeartSvg size={14} outline />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
