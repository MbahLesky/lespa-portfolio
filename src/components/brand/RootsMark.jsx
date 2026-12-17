/**
 * Motif 03 · Roots lattice, as a single tile: a diamond inside a diamond with a
 * seed at its centre. A nod to Ndop cloth from the Grassfields, drawn in the
 * logo's geometry. Indigo outline, Forest seed.
 */
export function RootsMark({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g fill="none" strokeLinejoin="round">
        <path d="M32 3 L61 32 L32 61 L3 32 Z" stroke="var(--indigo)" strokeWidth="3" />
        <path d="M32 15 L49 32 L32 49 L15 32 Z" stroke="var(--indigo)" strokeWidth="3" />
      </g>
      <circle cx="32" cy="32" r="6" fill="var(--forest)" />
    </svg>
  );
}

/** The same tile repeated as a border pattern. */
export function RootsLattice({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern id="roots-lattice" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" strokeLinejoin="round" stroke="var(--indigo)" strokeWidth="2.5">
            <path d="M28 4 L52 28 L28 52 L4 28 Z" />
            <path d="M28 14 L42 28 L28 42 L14 28 Z" />
          </g>
          <circle cx="28" cy="28" r="4" fill="var(--forest)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#roots-lattice)" />
    </svg>
  );
}
