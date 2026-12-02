import { useEffect, useRef } from "react";
import { pointer } from "./pointer.js";

const CFG = [
  { ease: 0.12, ox: 0, oy: 0 },
  { ease: 0.07, ox: -1, oy: 0.8 },
  { ease: 0.045, ox: 1, oy: -0.9 },
  { ease: 0.03, ox: 0.4, oy: 1.2 },
];

export default function Liquid() {
  const refs = useRef([]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = CFG.map(() => ({ x: innerWidth / 2, y: innerHeight / 2 }));
    let raf;

    const frame = (t) => {
      const s = t / 1000;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const w = el.offsetWidth, c = CFG[i], p = pos[i];
        const tx = (pointer.active ? pointer.x : innerWidth * 0.65) + c.ox * w * 0.55 + Math.sin(s * 0.6 + i * 2) * 40;
        const ty = (pointer.active ? pointer.y : innerHeight * 0.35) + c.oy * w * 0.55 + Math.cos(s * 0.5 + i * 3) * 40;
        p.x += (tx - p.x) * c.ease;
        p.y += (ty - p.y) * c.ease;
        el.style.transform = `translate(${p.x - w / 2}px, ${p.y - w / 2}px)`;
      });
      raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      refs.current.forEach((el, i) => {
        if (el) el.style.transform = `translate(${innerWidth * (0.3 + i * 0.15)}px, ${innerHeight * (0.25 + (i % 2) * 0.3)}px)`;
      });
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
        </filter>
      </svg>
      <div className="goo" aria-hidden="true">
        {[1, 2, 3, 4].map((n, i) => (
          <div key={n} ref={(el) => (refs.current[i] = el)} className={`blob b${n}`} />
        ))}
      </div>
    </>
  );
}
