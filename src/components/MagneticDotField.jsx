import { useEffect, useRef } from "react";

/**
 * Magnetic Cursor Repulsive Background
 * Renders a subtle minimal two-tone field of fine dots that smoothly repel away
 * from the cursor with spring physics and settle back cleanly.
 */
export function MagneticDotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const SPACING = 44;
    const RADIUS = 125;
    const MAX_PUSH = 20;

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const offsetX = (width % SPACING) / 2;
      const offsetY = (height % SPACING) / 2;
      for (let y = offsetY; y <= height; y += SPACING) {
        for (let x = offsetX; x <= width; x += SPACING) {
          dots.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0
          });
        }
      }
    };

    buildGrid();

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    let inkColor = "#ffffff";
    let frameCount = 0;

    const tick = () => {
      if (frameCount % 24 === 0) {
        inkColor = getComputedStyle(canvas).getPropertyValue("--ink").trim() || "#ffffff";
      }
      frameCount += 1;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = inkColor;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = d.ox;
        let ty = d.oy;
        let boost = 0;

        if (pointer.active) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < RADIUS * RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / RADIUS) * (1 - dist / RADIUS);
            const push = force * MAX_PUSH;
            tx = d.ox + (dx / dist) * push;
            ty = d.oy + (dy / dist) * push;
            boost = force;
          }
        }

        // Smooth spring toward target position
        d.vx = (d.vx + (tx - d.x) * 0.16) * 0.72;
        d.vy = (d.vy + (ty - d.y) * 0.16) * 0.72;
        d.x += d.vx;
        d.y += d.vy;

        const r = 1.15 + boost * 1.35;
        ctx.globalAlpha = 0.11 + boost * 0.32;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", buildGrid);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", buildGrid);
    };
  }, []);

  return <canvas ref={canvasRef} className="magnetic-dot-field" aria-hidden="true" />;
}
