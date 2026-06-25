import WeatherBar from './WeatherBar'

/** "Best months to visit" — label + the 12 bottom-aligned month bars. */
export default function WeatherChart({ title, months }) {
  return (
    <div className="flex flex-col gap-8">
      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-brand-subtle">
        {title}
      </span>

      <div className="no-scrollbar flex items-end gap-2 overflow-x-auto">
        {months.map((month, i) => (
          <WeatherBar key={`${month.m}-${i}`} {...month} />
        ))}
      </div>
    </div>
  )
}
