/** Waving Indonesia flag as SVG (emoji flags don't render on Windows). */
function IndonesiaFlag() {
  // Wavy silhouette shared by both colour bands
  const wave = 'M1,7 C8,4 14,5 20,6 C27,7 33,3 39,5 L39,23 C33,26 27,24 20,23 C13,22 7,26 1,24 Z'
  return (
    <svg
      width="38"
      height="28"
      viewBox="0 0 40 30"
      className="mb-6 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
      role="img"
      aria-label="Indonesia"
    >
      <defs>
        <clipPath id="flag-wave">
          <path d={wave} />
        </clipPath>
        {/* Fold shading to sell the wave */}
        <linearGradient id="flag-folds" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.16" />
          <stop offset="22%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="48%" stopColor="#000" stopOpacity="0.16" />
          <stop offset="74%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <g clipPath="url(#flag-wave)">
        <rect x="0" y="0" width="40" height="15" fill="#E70011" />
        <rect x="0" y="15" width="40" height="15" fill="#ffffff" />
        <rect x="0" y="0" width="40" height="30" fill="url(#flag-folds)" />
      </g>
    </svg>
  )
}

/** Flag → script kicker → big "Bali" title block. */
export default function HeroHeadline({ kicker, title }) {
  return (
    <div className="flex flex-col">
      <IndonesiaFlag />

      <span className="origin-left -rotate-[5deg] font-script text-[40px] font-bold leading-[1.1] text-warning [text-shadow:0_0_22px_rgba(255,164,0,0.35)]">
        {kicker}
      </span>

      <h1 className="mt-2 font-title text-6xl font-extrabold leading-none text-white [text-shadow:0_0_30px_rgba(255,255,255,0.28)] sm:text-[72px]">
        {title}
      </h1>
    </div>
  )
}
