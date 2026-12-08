"use client";

import { useEffect, useRef, useState } from "react";

const SWAG = 150; // px between two hanging points
const SAG = 16; // how low the wire hangs in the middle of a swag
const BULBS = [0.17, 0.39, 0.61, 0.83]; // where bulbs sit along each swag
const COLORS = ["ny-b1", "ny-b2", "ny-b3", "ny-b1"];

/** A string of lights hanging in swags under the header; shown only while the New Year decorations are on (CSS). */
export function Garland() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = Math.max(2, Math.round(width / SWAG));
  const sw = width / n;
  const top = 2;
  let wire = `M0 ${top}`;
  const bulbs: { x: number; y: number; a: number; c: string; delay: number }[] = [];
  for (let k = 0; k < n; k++) {
    wire += ` Q${k * sw + sw / 2} ${top + SAG * 2} ${(k + 1) * sw} ${top}`;
    BULBS.forEach((t, i) => {
      // quadratic curve with the control point 2*SAG below the ends: y = top + 4*SAG*t*(1-t)
      bulbs.push({
        x: k * sw + sw * t,
        y: top + 4 * SAG * t * (1 - t),
        a: (Math.atan(((1 - 2 * t) * 4 * SAG) / sw) * 180) / Math.PI,
        c: COLORS[i],
        delay: ((k * BULBS.length + i) % 4) * 0.6,
      });
    });
  }

  return (
    <div ref={ref} className="ny-garland" aria-hidden>
      {width > 0 && (
        <svg width={width} height={44} viewBox={`0 0 ${width} 44`}>
          <path d={wire} fill="none" className="ny-wire" strokeWidth={1.4} />
          {bulbs.map((b, i) => (
            <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.a.toFixed(1)})`}>
              <rect x={-2.2} y={0} width={4.4} height={3.6} rx={1} className="ny-cap" />
              <ellipse cx={0} cy={8.6} rx={3.6} ry={5.4} className={`ny-bulb ${b.c}`} style={{ animationDelay: `${b.delay}s` }} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
