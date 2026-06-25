import { ChevronDown } from 'lucide-react'

export default function FilterDropdown({ icon, label, value }) {
  return (
    <button
      type="button"
      className="group flex items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-page/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="text-[22px] leading-none" aria-hidden="true">
        {icon}
      </span>

      <span className="flex flex-col gap-0.5">
        <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.04em] text-tertiary">
          {label}
        </span>
        <span className="text-[14px] font-semibold leading-[18px] text-ink">{value}</span>
      </span>

      <ChevronDown
        className="size-5 text-ink transition-transform group-hover:translate-y-0.5"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  )
}
