import type { CSSProperties } from "react";

export function FlatBarIcon({ style }: { style?: CSSProperties }) {
  return (
    <svg
      style={style}
      width="250"
      height="250"
      viewBox="0 0 250 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="25" y="106" width="200" height="30" stroke="currentColor" />
      <g stroke="currentColor" strokeWidth="0.5">
        <path d="M25 136v17m200-17v17M25 149h92m16 0h92" />
        <path d="M25 106H8m17 30H8m5-30v8m0 14v8" />
      </g>
      <g fill="currentColor" fontFamily="system-ui, sans-serif" fontSize="16" textAnchor="middle">
        <text x="125" y="154">
          a
        </text>
        <text x="13" y="126">
          s
        </text>
      </g>
    </svg>
  );
}
