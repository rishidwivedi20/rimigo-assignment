const LEVEL_BG = {
  best: 'bg-success-deep',
  good: 'bg-success',
  warm: 'bg-warning-ink',
  avoid: 'bg-error',
}

/** A single month column: emoji → colored bar (with temp) → month initial. */
export default function WeatherBar({ m, temp, icon, height, level }) {
  return (
    <div className="flex w-9 shrink-0 flex-col items-center justify-end">
      <span className="mb-1.5 text-xl leading-none" aria-hidden="true">
        {icon}
      </span>

      <div
        className={`flex w-9 items-end justify-center rounded-md pb-1.5 ${LEVEL_BG[level]}`}
        style={{ height: `${height}px` }}
      >
        <span className="text-xs font-medium leading-none text-white">{temp}</span>
      </div>

      <span className="mt-2 text-xs font-medium leading-4 text-white/55">{m}</span>
    </div>
  )
}
