/** Rimigo wordmark: compass with filled two-tone kite needle + rounded name. */
export default function Logo({ name }) {
  return (
    <a
      href="/"
      className="inline-flex items-center gap-2.5 text-white"
    >
      <svg
        className="size-8"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
        {/* Compass needle — top-left half filled white, bottom-right half dark */}
        <path
          d="M16 7 L19.5 16 L16 25 L16 16 Z"
          fill="currentColor"
          transform="rotate(35 16 16)"
        />
        <path
          d="M16 7 L12.5 16 L16 25 L16 16 Z"
          fill="rgba(255,255,255,0.3)"
          transform="rotate(35 16 16)"
        />
      </svg>
      <span className="font-logo text-[22px] font-semibold tracking-[-0.01em]">{name}</span>
    </a>
  )
}
