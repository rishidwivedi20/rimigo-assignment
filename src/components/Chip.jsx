/** Selectable pill tag. `active` renders the selected (purple) state. */
export default function Chip({ label, active = false, onClick }) {
  const base =
    'inline-flex h-[36px] shrink-0 items-center rounded-full border px-4 text-[14px] font-medium leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40'
  const state = active
    ? 'border-brand bg-brand-subtle/40 text-brand'
    : 'border-line bg-white text-secondary hover:border-placeholder hover:bg-page'

  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={`${base} ${state}`}>
      {label}
    </button>
  )
}
