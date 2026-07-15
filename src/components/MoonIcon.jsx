// Renders a moon disc whose lit portion visually matches the real
// illumination percentage for that date, using an SVG mask.
export default function MoonIcon({ phaseValue, illumination, size = 28 }) {
  const waxing = phaseValue < 0.5;
  const id = `moon-${Math.round(phaseValue * 10000)}-${size}`;
  // Offset the terminator ellipse across the disc based on phase.
  const offset = Math.cos(phaseValue * 2 * Math.PI) * (size / 2);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`${illumination}% illuminated moon`}
    >
      <defs>
        <mask id={id}>
          <rect width={size} height={size} fill="black" />
          <circle cx={size / 2} cy={size / 2} r={size / 2 - 1} fill="white" />
          <ellipse
            cx={size / 2 + (waxing ? offset : -offset)}
            cy={size / 2}
            rx={Math.abs(offset)}
            ry={size / 2 - 1}
            fill="black"
          />
        </mask>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 1}
        fill="#242154"
        stroke="#4a4680"
        strokeWidth="1"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 1}
        fill="#f2c14e"
        mask={`url(#${id})`}
      />
    </svg>
  );
}