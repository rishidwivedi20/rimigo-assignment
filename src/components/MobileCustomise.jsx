import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-react'
import Chip from './Chip'
import Button from './Button'

const pill =
  'inline-flex h-8 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-3 text-[13px] font-medium text-secondary'

/**
 * Mobile-only customise block (matches the 390px frame): lavender title band,
 * scrolling filter/chip rails, then the "Create your own trip" footer which sits
 * at the bottom of the flow with the empty results area filling the gap above it.
 */
export default function MobileCustomise({ customise, mobile }) {
  return (
    <section className="flex flex-1 flex-col bg-white sm:hidden">
      {/* Lavender title band */}
      <div className="bg-brand-subtle/70 py-3.5">
        <h2 className="text-center text-[13px] font-extrabold uppercase tracking-[0.06em] text-ink">
          {customise.titlePrefix}{' '}
          <span className="italic text-brand">{customise.titleHighlight}</span>{' '}
          {customise.titleSuffix}
        </h2>
      </div>

      {/* Filters / Sort + quick filters rail */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 pb-2 pt-4">
        <button type="button" className={pill}>
          <SlidersHorizontal className="size-4" strokeWidth={2} aria-hidden="true" />
          {mobile.filtersLabel}
        </button>
        <button type="button" className={pill}>
          <ArrowUpDown className="size-4" strokeWidth={2} aria-hidden="true" />
          {mobile.sortLabel}
        </button>
        <span className="h-5 w-px shrink-0 bg-line" aria-hidden="true" />
        {mobile.quickFilters.map((label) => (
          <button key={label} type="button" className={pill}>
            {label}
            <ChevronDown className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        ))}
      </div>

      {/* Chips rail */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-2">
        {customise.chips.map((chip) => (
          <Chip key={chip.label} {...chip} />
        ))}
      </div>

      {/* Results bar + empty white results area that fills remaining height */}
      <p className="bg-page py-2 text-center text-sm text-tertiary">{customise.resultsText}</p>
      <div className="flex-1 bg-white" />

      {/* Create-your-own-trip footer (in flow, anchored to the bottom) */}
      <div className="border-t border-line bg-white px-8 pb-8 pt-5">
        <p className="mb-3 text-center text-[13px] font-bold uppercase tracking-[0.04em] text-ink">
          {mobile.createOwnTrip}
        </p>
        <Button variant="primary" className="w-full py-4">
          {mobile.planMyTrip}
        </Button>
      </div>
    </section>
  )
}
