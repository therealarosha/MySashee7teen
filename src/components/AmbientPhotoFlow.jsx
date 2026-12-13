import { HeartSvg } from "./HeartAtmosphere.jsx";

/**
 * Subtle, low-opacity infinite looping photo strips along the very top & bottom
 * background edges so the solid 2-tone background stays completely clean and visible.
 * Once real photos are added to `photos`, they flow seamlessly in a soft loop.
 */
export function AmbientPhotoFlow({ photos = [] }) {
  const items =
    photos.length > 0
      ? photos
      : Array.from({ length: 8 }, (_, i) => ({
          id: i,
          src: null,
          label: `us · ${String(i + 1).padStart(2, "0")}`
        }));

  // Duplicate for seamless infinite CSS marquee loop
  const loopItems = [...items, ...items];

  return (
    <div className="ambient-photo-flow" aria-hidden="true">
      <div className="photo-flow-strip strip-top">
        <div className="photo-flow-track track-left">
          {loopItems.map((item, idx) => (
            <div className="flow-tile" key={`top-${idx}`}>
              {item.src ? (
                <img src={item.src} alt="" loading="lazy" />
              ) : (
                <div className="flow-tile-ghost">
                  <HeartSvg size={14} outline />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="photo-flow-strip strip-bottom">
        <div className="photo-flow-track track-right">
          {loopItems.map((item, idx) => (
            <div className="flow-tile" key={`bot-${idx}`}>
              {item.src ? (
                <img src={item.src} alt="" loading="lazy" />
              ) : (
                <div className="flow-tile-ghost">
                  <HeartSvg size={14} outline />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
