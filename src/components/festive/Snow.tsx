/** Light snow behind the home hero; shown only while the New Year decorations are on (CSS). */
export function Snow() {
  return (
    <div className="ny-snow" aria-hidden>
      {Array.from({ length: 28 }, (_, k) => {
        const size = 2 + ((k * 7) % 4);
        return (
          <i
            key={k}
            style={{
              left: `${(k * 37) % 100}%`,
              width: size,
              height: size,
              opacity: 0.5 + (k % 3) * 0.2,
              animationDuration: `${9 + (k % 5) * 2}s`,
              animationDelay: `-${((k * 1.7) % 12).toFixed(1)}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** A six-armed snowflake drawn in the logo's coordinates, replacing the star while the decorations are on. */
export function LogoSnowflake({ size }: { size: number }) {
  let d = "";
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    d += `M0 0L${(11 * c).toFixed(2)} ${(11 * s).toFixed(2)}`;
    for (const side of [-1, 1]) {
      const b = a + side * 0.7;
      d += `M${(6.5 * c).toFixed(2)} ${(6.5 * s).toFixed(2)}L${(6.5 * c + 4.2 * Math.cos(b)).toFixed(2)} ${(6.5 * s + 4.2 * Math.sin(b)).toFixed(2)}`;
    }
  }
  return (
    <svg width={size} height={size} viewBox="-9.78 -3.66 71.33 71.33" fill="none" strokeLinecap="round" className="ny-flake" aria-hidden>
      <path transform="translate(32 32)" d={d} strokeWidth={2.4} style={{ stroke: "var(--lm-star)" }} />
    </svg>
  );
}
