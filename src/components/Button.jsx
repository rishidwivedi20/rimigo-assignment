const VARIANTS = {
  primary:
    'bg-brand text-white hover:bg-brand-dark active:bg-brand-strong shadow-[0_6px_20px_-6px_rgba(112,17,246,0.55)]',
  ghost:
    'bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/40 active:bg-white/15',
}

/** Rounded-rectangle button used in the navbar and the mobile footer. */
export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-xl px-3.5 py-3 text-[15px] font-semibold leading-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
