/**
 * Motif 04 · Corner frame. Two brackets, top-left and bottom-right, drawn from
 * the logo's stroke weight. Frames a photo or project image without boxing it.
 *
 * Colour follows `currentColor`, so a project card can pass its own colour.
 */
export function CornerFrame({ className = "", size = 14 }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d={`M1 ${size} V1 H${size}`} vectorEffect="non-scaling-stroke" />
        <path d={`M99 ${100 - size} V99 H${100 - size}`} vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
