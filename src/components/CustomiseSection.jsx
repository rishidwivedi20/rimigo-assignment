import { Fragment, useState } from 'react'
import { ArrowUpDown, ChevronDown } from 'lucide-react'
import FilterDropdown from './FilterDropdown'
import Chip from './Chip'

export default function CustomiseSection({ data }) {
  // Selectable chips — initialised from the JSON's `active` flags
  const [selected, setSelected] = useState(
    () => new Set(data.chips.filter((c) => c.active).map((c) => c.label)),
  )

  const toggle = (label) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })

  return (
    <section className="hidden bg-page sm:block">
      <div className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8">
        {/* Card — image + title + filter options */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(13,12,13,0.12)]">
          {/* Bali landscape backdrop, faded to white */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/assets/customise-bg.jpg"
              alt=""
              className="h-full w-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.50) 22%, rgba(255,255,255,0.85) 38%, #ffffff 52%)',
              }}
            />
          </div>

          {/* Header */}
          <div className="relative pt-6 text-center">
            <h2 className="text-[16px] font-extrabold uppercase tracking-[0.08em] text-ink">
              {data.titlePrefix}{' '}
              <span className="italic text-brand">{data.titleHighlight}</span>{' '}
              {data.titleSuffix}
            </h2>
            <p className="mt-1 text-[12px] text-tertiary">{data.subtitle}</p>
          </div>

          {/* Filters evenly distributed with vertical dividers */}
          <div className="relative flex items-center justify-evenly px-4 pb-6 pt-5">
            {data.filters.map((filter, i) => (
              <Fragment key={filter.id}>
                {i > 0 && (
                  <span className="h-10 w-px shrink-0 bg-line" aria-hidden="true" />
                )}
                <FilterDropdown {...filter} />
              </Fragment>
            ))}
          </div>
        </div>

        {/* Selectable chips + results + sort (below the card) */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            {data.chips.map((chip) => (
              <Chip
                key={chip.label}
                label={chip.label}
                active={selected.has(chip.label)}
                onClick={() => toggle(chip.label)}
              />
            ))}
          </div>

          <span className="text-[13px] font-medium text-brand">{data.resultsText}</span>
          <span className="h-6 w-px bg-line" aria-hidden="true" />
          <button
            type="button"
            className="inline-flex h-[36px] items-center gap-2 rounded-full border border-secondary bg-white px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-page"
          >
            <ArrowUpDown className="size-4" strokeWidth={2} aria-hidden="true" />
            {data.sortLabel}
          </button>
        </div>

        {/* View More */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-subtle/50 px-5 py-2 text-[14px] font-semibold text-brand transition-colors hover:bg-brand-subtle/70"
          >
            {data.viewMoreLabel}
            <ChevronDown className="size-4" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
