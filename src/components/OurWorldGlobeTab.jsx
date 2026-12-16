import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Compass, Globe, MapPin, Plane, Sparkles } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { MorphActionButton, VelocityTilt } from "./MotionPrimitives.jsx";

export const PASSPORT_STORAGE_KEY = "sashee_17_passport_v1";

export function loadSavedPassportStamps() {
  try {
    const raw = localStorage.getItem(PASSPORT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const PRESET_PLACES = [
  {
    id: "colombo",
    name: "Colombo, Sri Lanka",
    tag: "home · where our story began",
    lat: 6.9271,
    lng: 79.8612,
    kind: "memory",
    photo: "./photos/me-n-her/best-memory-5779.jpg",
    note: "Where my favorite star was born on Jan 1, 2010 — 364 days as Head Prefect, beach sunsets, and the place my whole universe lives ♡"
  },
  {
    id: "russia",
    name: "Moscow, Russia",
    tag: "memory · all-star champion",
    lat: 55.7558,
    lng: 37.6173,
    kind: "memory",
    photo: "./photos/russia/russia-01.jpg",
    note: "Russian Christmas All-Star Dance Champion — watching you shine on an international stage & kick off your year in style ★"
  },
  {
    id: "switzerland",
    name: "Swiss Alps, Switzerland",
    tag: "someday · hand in hand",
    lat: 46.5547,
    lng: 7.9821,
    kind: "dream",
    note: "Snowy mornings, quiet mountain trains, warm chocolate, and your laugh echoing across the Alps ♡"
  },
  {
    id: "japan",
    name: "Kyoto, Japan",
    tag: "someday · hand in hand",
    lat: 35.0116,
    lng: 135.7681,
    kind: "dream",
    note: "Evening lantern streets, cherry blossoms drifting like roses, and doing nothing & everything together ♡"
  },
  {
    id: "paris",
    name: "Paris, France",
    tag: "someday · hand in hand",
    lat: 48.8566,
    lng: 2.3522,
    kind: "dream",
    note: "Midnight lights under the dark blue sky — though the brightest glow will always be right beside me ♡"
  },
  {
    id: "iceland",
    name: "Reykjavik, Iceland",
    tag: "someday · hand in hand",
    lat: 64.1466,
    lng: -21.9426,
    kind: "dream",
    note: "Chasing the Northern Lights together and staring up at the sky we've always shared ♡"
  },
  {
    id: "maldives",
    name: "Maldives",
    tag: "someday · hand in hand",
    lat: 4.1755,
    lng: 73.5093,
    kind: "dream",
    note: "Sitting where the world we know ends and sapphire waves vanish near our feet in the sand ♡"
  }
];

// Lookup table for popular dream cities/countries Sashee might stamp
const KNOWN_COORDS = {
  london: [51.5, -0.12],
  uk: [54.0, -2.0],
  italy: [41.9, 12.5],
  rome: [41.9, 12.5],
  venice: [45.44, 12.31],
  korea: [37.56, 126.97],
  seoul: [37.56, 126.97],
  tokyo: [35.68, 139.65],
  dubai: [25.2, 55.27],
  singapore: [1.35, 103.82],
  bali: [-8.34, 115.09],
  thailand: [13.75, 100.5],
  australia: [-33.86, 151.2],
  sydney: [-33.86, 151.2],
  newyork: [40.71, -74.0],
  usa: [39.8, -98.5],
  canada: [45.42, -75.69],
  greece: [37.98, 23.72],
  santorini: [36.39, 25.46],
  spain: [40.42, -3.7],
  norway: [59.91, 10.75],
  turkey: [41.0, 28.97],
  egypt: [30.04, 31.23],
  india: [20.59, 78.96],
  newzealand: [-41.28, 174.77],
  brazil: [-22.9, -43.17]
};

function resolveCoords(placeName) {
  const key = placeName.toLowerCase().replace(/[^a-z]/g, "");
  for (const [k, coords] of Object.entries(KNOWN_COORDS)) {
    if (key.includes(k)) return { lat: coords[0], lng: coords[1] };
  }
  // Deterministic scenic coordinate for any custom place name
  let hash = 0;
  for (let i = 0; i < placeName.length; i++) {
    hash = (hash * 31 + placeName.charCodeAt(i)) % 360;
  }
  return { lat: ((hash % 90) - 35), lng: ((hash * 3) % 320) - 160 };
}

// Simplified landmass clusters (lat, lng) for an airy dotted minimal 2-tone globe
const LAND_SEEDS = [
  // Asia & Sri Lanka
  [7, 80], [10, 77], [15, 78], [21, 78], [26, 80], [28, 86], [22, 88], [18, 83],
  [32, 76], [36, 74], [35, 102], [30, 106], [25, 112], [32, 118], [38, 116], [42, 122],
  [46, 128], [52, 116], [56, 102], [58, 86], [62, 74], [64, 96], [66, 120], [60, 138],
  [36, 138], [34, 135], [14, 101], [4, 102], [-6, 107], [-2, 115], [14, 121],
  [24, 46], [28, 52], [32, 54], [38, 42], [40, 62], [46, 68], [52, 60],
  // Europe & Russia
  [56, 38], [60, 32], [54, 24], [52, 14], [48, 8], [48, 2], [44, 12], [41, -4],
  [52, -1], [58, 12], [64, 18], [64, -21], [50, 32], [46, 38], [40, 22],
  // Africa
  [32, 30], [32, 10], [34, -5], [24, 14], [20, 30], [14, 0], [10, 18], [8, 38],
  [0, 18], [0, 34], [-10, 22], [-14, 34], [-22, 20], [-30, 24], [-18, 46],
  // North America
  [62, -148], [60, -124], [56, -106], [52, -88], [48, -72], [44, -96], [42, -118],
  [36, -118], [36, -98], [34, -82], [28, -98], [22, -102], [16, -92], [10, -84],
  [68, -42], [72, -38],
  // South America
  [6, -74], [4, -60], [-4, -74], [-4, -56], [-8, -40], [-14, -48], [-16, -68],
  [-24, -58], [-24, -46], [-34, -64], [-44, -70], [-52, -70],
  // Australia & NZ
  [-18, 128], [-20, 142], [-26, 134], [-28, 150], [-34, 148], [-32, 118], [-40, 174]
];

function degToRad(d) {
  return (d * Math.PI) / 180;
}

function latLngTo3D(lat, lng) {
  const phi = degToRad(90 - lat);
  const theta = degToRad(lng + 180);
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta)
  };
}

function projectPoint(p, rotY, rotX, cx, cy, r) {
  // Rotate around Y
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return {
    x: cx + x1 * r,
    y: cy - y2 * r,
    z: z2
  };
}

export function OurWorldGlobeTab({ webhookUrl }) {
  const canvasRef = useRef(null);
  const [customStamps, setCustomStamps] = useState(() => loadSavedPassportStamps());
  const [selectedId, setSelectedId] = useState("colombo");
  const [filterKind, setFilterKind] = useState("all"); // Hick's Law filter: all | memory | dream
  const [dreamInput, setDreamInput] = useState("");
  const [stampStatus, setStampStatus] = useState("idle");

  const allPlaces = useMemo(
    () => [
      ...PRESET_PLACES,
      ...customStamps.map((s) => ({
        id: `stamp-${s.id}`,
        name: s.place,
        tag: "sashee's passport stamp ★",
        lat: s.lat,
        lng: s.lng,
        kind: "stamp",
        note: `Stamped by Sashee on ${s.at} — added to Arosha's secret bucket list forever ♡`
      }))
    ],
    [customStamps]
  );

  const visiblePlaces = useMemo(() => {
    if (filterKind === "memory") return allPlaces.filter((p) => p.kind === "memory");
    if (filterKind === "dream") return allPlaces.filter((p) => p.kind !== "memory");
    return allPlaces;
  }, [allPlaces, filterKind]);

  const activePlace = useMemo(
    () => allPlaces.find((p) => p.id === selectedId) || allPlaces[0],
    [allPlaces, selectedId]
  );

  // Rotation state stored in ref for 60fps Canvas loop
  const rotRef = useRef({
    y: -degToRad(79.86 + 90),
    x: degToRad(16),
    targetY: null,
    targetX: null,
    dragging: false,
    lastX: 0,
    lastY: 0,
    velY: 0.0024
  });

  const placesRef = useRef(allPlaces);
  placesRef.current = allPlaces;
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;

  const focusPlace = (place) => {
    setSelectedId(place.id);
    rotRef.current.targetY = -degToRad(place.lng + 90);
    rotRef.current.targetX = Math.max(-0.85, Math.min(0.85, degToRad(place.lat * 0.72)));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const land3D = LAND_SEEDS.map(([lat, lng]) => latLngTo3D(lat, lng));
    const colombo3D = latLngTo3D(6.9271, 79.8612);

    let rafId = 0;
    let frame = 0;
    let ink = "#ffffff";
    let bg = "#15233E";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const SIZE = 320;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = () => {
      if (frame % 25 === 0) {
        const cs = getComputedStyle(canvas);
        ink = cs.getPropertyValue("--ink").trim() || "#ffffff";
        bg = cs.getPropertyValue("--bg").trim() || "#15233E";
      }
      frame += 1;

      const rot = rotRef.current;
      if (!rot.dragging) {
        if (rot.targetY !== null) {
          // Shortest angular distance ease
          let diffY = rot.targetY - rot.y;
          while (diffY > Math.PI) diffY -= Math.PI * 2;
          while (diffY < -Math.PI) diffY += Math.PI * 2;
          rot.y += diffY * 0.09;
          rot.x += (rot.targetX - rot.x) * 0.09;
          if (Math.abs(diffY) < 0.006 && Math.abs(rot.targetX - rot.x) < 0.006) {
            rot.targetY = null;
            rot.targetX = null;
            rot.velY = 0.0022;
          }
        } else {
          rot.y += rot.velY;
          rot.velY = rot.velY * 0.985 + 0.0022 * 0.015;
        }
      }

      const cx = SIZE / 2;
      const cy = SIZE / 2;
      const r = 132;

      ctx.clearRect(0, 0, SIZE, SIZE);

      // Outer subtle atmosphere halo
      ctx.beginPath();
      ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.12;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Main globe rim
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Latitude & longitude graticule lines
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.11;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lng = -180; lng <= 180; lng += 10) {
          const proj = projectPoint(latLngTo3D(lat, lng), rot.y, rot.x, cx, cy, r);
          if (proj.z >= -0.05) {
            if (!started) {
              ctx.moveTo(proj.x, proj.y);
              started = true;
            } else {
              ctx.lineTo(proj.x, proj.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lng = -180; lng < 180; lng += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -80; lat <= 80; lat += 10) {
          const proj = projectPoint(latLngTo3D(lat, lng), rot.y, rot.x, cx, cy, r);
          if (proj.z >= -0.05) {
            if (!started) {
              ctx.moveTo(proj.x, proj.y);
              started = true;
            } else {
              ctx.lineTo(proj.x, proj.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Landmass dots
      ctx.fillStyle = ink;
      for (let i = 0; i < land3D.length; i++) {
        const proj = projectPoint(land3D[i], rot.y, rot.x, cx, cy, r);
        if (proj.z > -0.1) {
          ctx.globalAlpha = 0.16 + Math.max(0, proj.z) * 0.42;
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Curved 3D flight arcs from Colombo to each destination
      const places = placesRef.current;
      const pulse = 0.5 + 0.5 * Math.sin(frame * 0.07);

      for (let i = 0; i < places.length; i++) {
        const pl = places[i];
        if (pl.id === "colombo") continue;
        const dst = latLngTo3D(pl.lat, pl.lng);
        const isSel = pl.id === selectedIdRef.current;

        ctx.beginPath();
        let started = false;
        const steps = 26;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const elev = 1 + Math.sin(t * Math.PI) * 0.18;
          const ix = (colombo3D.x * (1 - t) + dst.x * t);
          const iy = (colombo3D.y * (1 - t) + dst.y * t);
          const iz = (colombo3D.z * (1 - t) + dst.z * t);
          const len = Math.hypot(ix, iy, iz) || 1;
          const arcPt = { x: (ix / len) * elev, y: (iy / len) * elev, z: (iz / len) * elev };
          const proj = projectPoint(arcPt, rot.y, rot.x, cx, cy, r);
          if (proj.z > -0.08) {
            if (!started) {
              ctx.moveTo(proj.x, proj.y);
              started = true;
            } else {
              ctx.lineTo(proj.x, proj.y);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = ink;
        ctx.setLineDash(isSel ? [] : [3, 4]);
        ctx.lineWidth = isSel ? 1.8 : 1;
        ctx.globalAlpha = isSel ? 0.92 : 0.34;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw Pins on front hemisphere
      for (let i = 0; i < places.length; i++) {
        const pl = places[i];
        const proj = projectPoint(latLngTo3D(pl.lat, pl.lng), rot.y, rot.x, cx, cy, r);
        if (proj.z < 0.02) continue;

        const isSel = pl.id === selectedIdRef.current;

        // Pulsing ring for active pin
        if (isSel) {
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, 7 + pulse * 6, 0, Math.PI * 2);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = 0.65 * (1 - pulse * 0.6);
          ctx.stroke();
        }

        ctx.globalAlpha = isSel ? 1 : 0.82;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, isSel ? 5.2 : 3.6, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();

        if (pl.kind !== "memory") {
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, isSel ? 2.1 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = bg;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e) => {
    rotRef.current.dragging = true;
    rotRef.current.targetY = null;
    rotRef.current.targetX = null;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
    rotRef.current.y += dx * 0.008;
    rotRef.current.x = Math.max(-0.9, Math.min(0.9, rotRef.current.x + dy * 0.006));
    rotRef.current.velY = dx * 0.0022;
  };

  const handlePointerUp = () => {
    rotRef.current.dragging = false;
  };

  const handleStampDestination = async (e) => {
    e.preventDefault();
    const place = dreamInput.trim();
    if (!place || stampStatus === "loading") return;

    setStampStatus("loading");
    const coords = resolveCoords(place);
    const entry = {
      id: Date.now(),
      place,
      lat: coords.lat,
      lng: coords.lng,
      at: new Date().toLocaleDateString()
    };

    const next = [entry, ...customStamps];
    setCustomStamps(next);
    setDreamInput("");

    try {
      localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }

    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "✈️ Sashee stamped a dream destination on Our World!",
            destination: place,
            at: entry.at
          })
        });
      } catch {
        // Silently continue
      }
    }

    // Doherty Threshold (< 400ms perceived confirmation)
    setTimeout(() => {
      setStampStatus("done");
      confetti({ particleCount: 45, spread: 65, origin: { y: 0.6 } });
      setFilterKind("all");
      focusPlace({ id: `stamp-${entry.id}`, lat: entry.lat, lng: entry.lng });
      setTimeout(() => setStampStatus("idle"), 1350);
    }, 360);
  };

  return (
    <div className="treasure-pane globe-pane">
      {/* Left: Interactive 3D Spinning Two-Tone Globe */}
      <div className="globe-stage">
        <div className="globe-kicker">
          <Globe size={12} />
          <span>drag to spin · 8 billion worlds, one sashee ♡</span>
        </div>

        <canvas
          ref={canvasRef}
          className="globe-canvas is-clickable"
          width={320}
          height={320}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          aria-label="Interactive 3D two-tone globe of our memories and future dreams"
        />

        {/* Hick's Law quick filter: reduces choice clutter */}
        <div className="globe-filter-row" role="tablist" aria-label="Filter destinations">
          {[
            { id: "all", label: "All" },
            { id: "memory", label: "Memories" },
            { id: "dream", label: "Someday" }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`globe-filter-btn is-clickable ${filterKind === f.id ? "active" : ""}`}
              onClick={() => setFilterKind(f.id)}
            >
              {filterKind === f.id && (
                <motion.span
                  layoutId="globeFilterGlide"
                  className="globe-pin-pill-bg"
                  transition={{ type: "spring", stiffness: 460, damping: 32 }}
                />
              )}
              <span className="globe-pin-inner">{f.label}</span>
            </button>
          ))}
        </div>

        {/* Quick Destination Pills with Spring Tab Pill Glide */}
        <div className="globe-pins-row" role="tablist" aria-label="Pinned destinations">
          {visiblePlaces.map((pl) => {
            const isActive = activePlace?.id === pl.id;
            return (
              <button
                key={pl.id}
                type="button"
                className={`globe-pin-btn is-clickable ${isActive ? "active" : ""}`}
                onClick={() => focusPlace(pl)}
              >
                {isActive && (
                  <motion.span
                    layoutId="globePinPill"
                    className="globe-pin-pill-bg"
                    transition={{ type: "spring", stiffness: 430, damping: 32 }}
                  />
                )}
                <span className="globe-pin-inner">
                  <MapPin size={10} />
                  <span>{pl.name.split(",")[0]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Expand-the-Same-Element (layout) Velocity-Tilt Memory Card + Bucket-List Passport */}
      <div className="globe-side">
        <motion.div layout transition={{ type: "spring", stiffness: 360, damping: 30 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlace.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <VelocityTilt maxTilt={4.5} className="globe-detail-card">
              <div className="globe-card-top">
                <span className="globe-card-tag">
                  {activePlace.kind === "memory" ? <HeartSvg size={10} /> : <Plane size={11} />}
                  <span>{activePlace.tag}</span>
                </span>
                <span className="globe-card-coords">
                  {activePlace.lat.toFixed(1)}°, {activePlace.lng.toFixed(1)}°
                </span>
              </div>

              {activePlace.photo && (
                <div className="globe-card-photo">
                  <img src={activePlace.photo} alt={activePlace.name} />
                </div>
              )}

                <h3 className="globe-card-title">{activePlace.name}</h3>
                <p className="globe-card-note">“{activePlace.note}”</p>
              </VelocityTilt>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bucket-List Passport Stamp Form (Saves to Arosha's Vault!) */}
        <form className="passport-form" onSubmit={handleStampDestination}>
          <div className="passport-label">
            <Compass size={12} />
            <span>bucket-list passport · take me here someday ♡</span>
          </div>
          <div className="passport-input-row">
            <input
              type="text"
              className="lock-input passport-input"
              placeholder="e.g. Santorini, Seoul, London…"
              value={dreamInput}
              onChange={(e) => setDreamInput(e.target.value)}
            />
            <MorphActionButton
              type="submit"
              status={stampStatus}
              disabled={!dreamInput.trim()}
              idleLabel="stamp"
              loadingLabel="pinning…"
              doneLabel="pinned ♡"
              icon={<Sparkles size={13} />}
              className="solid-cta passport-btn"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
