/** Original inline SVG ornaments — no stock assets, no government marks. */

export function DubaiArabesquePattern({
  className,
  opacity = 0.07,
}: {
  className?: string;
  opacity?: number;
}) {
  const id = "dubai-arabesque-tile";
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern height="120" id={id} patternUnits="userSpaceOnUse" width="120">
          <path
            d="M60 8 72 32 96 32 78 48 84 72 60 58 36 72 42 48 24 32 48 32Z"
            fill="#c9a962"
            fillOpacity={opacity}
          />
          <path
            d="M60 52 68 68 84 68 72 80 76 96 60 86 44 96 48 80 36 68 52 68Z"
            fill="#d4bc7a"
            fillOpacity={opacity * 0.85}
          />
          <circle cx="60" cy="60" fill="none" r="18" stroke="#c9a962" strokeOpacity={opacity * 1.2} strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect fill={`url(#${id})`} height="120" width="120" />
    </svg>
  );
}

export function DubaiSkylineLineArt({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 800 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 100h800v20H0z"
        fill="#0a0e14"
        fillOpacity="0.4"
      />
      <g stroke="#c9a962" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.55" strokeWidth="1.25">
        <path d="M40 100V55l18-22 18 22v45" />
        <path d="M110 100V70l12-35 8 20 8-20 12 35v30" />
        <path d="M180 100V45l22-18 22 18v55" />
        <path d="M260 100V62l14-40 6 14 6-14 14 40v38" />
        <path d="M330 100V35l28-12 28 12v65" />
        <path d="M420 100V50l20-28 20 28v50" />
        <path d="M490 100V68l16-38 10 22 10-22 16 38v32" />
        <path d="M560 100V42l24-16 24 16v58" />
        <path d="M640 100V58l18-30 18 30v42" />
        <path d="M710 100V72l14-28 14 28v28" />
        <path d="M0 100h800" strokeOpacity="0.35" />
      </g>
    </svg>
  );
}

export function DubaiGoldRule({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className ?? "flex items-center gap-3 py-2"}>
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#c9a962]/70" />
      <span className="h-2 w-2 rotate-45 bg-[#d4af6a]/80" />
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#c9a962]/70" />
    </div>
  );
}