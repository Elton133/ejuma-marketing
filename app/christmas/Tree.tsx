/**
 * The card's Christmas tree: one green line with a curl at each side, a red
 * star on top and small stars around it. Drawn for Beagine; the page and the
 * link preview image both use it.
 */
export const TREE_PATH =
  "M 8 134 C 40 120, 78 120, 84 132 C 89 144, 62 148, 60 137 C 58 126, 80 118, 100 119 C 84 119, 66 117, 76 108 C 84 101, 94 94, 103 90 C 90 90, 80 86, 89 79 C 96 73, 103 68, 108 64 C 100 62, 95 58, 103 51 C 110 44, 116 36, 120 26 C 124 36, 130 44, 137 51 C 145 58, 140 62, 132 64 C 137 68, 144 73, 151 79 C 160 86, 150 90, 137 90 C 146 94, 156 101, 164 108 C 174 117, 156 119, 140 119 C 160 118, 182 126, 180 137 C 178 148, 151 144, 156 132 C 162 120, 200 120, 232 134";

const STAR = "M0 -12 l3.2 7.2 7.8 .6 -6 5 1.9 7.6 -6.9 -4.2 -6.9 4.2 1.9 -7.6 -6 -5 7.8 -.6z";
/** Small stars: [x, y]. */
const SPARKS: [number, number][] = [
  [138, 34],
  [84, 66],
  [160, 92],
  [78, 150],
  [164, 150],
];

export const TREE_GREEN = "#2F5233";
export const STAR_RED = "#B3122E";

export function Tree({ className = "", width, height }: { className?: string; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 240 160" className={className} width={width} height={height} role="img" aria-label="A Christmas tree">
      <path d={TREE_PATH} fill="none" stroke={TREE_GREEN} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={STAR} transform="translate(120 24)" fill={STAR_RED} />
      {SPARKS.map(([x, y]) => (
        <path key={`${x}-${y}`} d={STAR} transform={`translate(${x} ${y}) scale(0.42)`} fill={STAR_RED} />
      ))}
    </svg>
  );
}
