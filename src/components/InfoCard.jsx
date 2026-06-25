import { CalendarDays, IdCard } from 'lucide-react'

const ICONS = {
  'calendar-days': CalendarDays,
  'id-card': IdCard,
}

/** Frosted glass card in the hero (Ideal Duration / Visa Info). */
export default function InfoCard({ icon, label, value }) {
  const Icon = ICONS[icon]
  return (
    <div className="flex min-w-[127px] flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.08] px-3 py-1.5 backdrop-blur-sm">
      <div className="flex items-center gap-1.5 text-[#b3a9c9]">
        <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.04em]">
          {label}
        </span>
        {Icon && <Icon className="size-3.5" strokeWidth={2} aria-hidden="true" />}
      </div>
      <span className="text-sm font-medium leading-5 text-white">{value}</span>
    </div>
  )
}
