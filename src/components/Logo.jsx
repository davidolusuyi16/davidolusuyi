export function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3 font-display text-2xl font-bold leading-none text-cream">
      <span className={`${compact ? "h-10 w-10" : "h-12 w-12"} relative grid place-items-center overflow-hidden rounded-full border border-harvest/50 bg-gradient-to-br from-harvest/25 via-plum/20 to-black/20 shadow-gold`}>
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full">
          <circle cx="32" cy="32" r="29" fill="rgba(8,6,9,.25)" stroke="#f8dc91" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="22" fill="rgba(8,6,9,.48)" stroke="rgba(255,248,236,.18)" />
          <path d="M32 8l2.6 7.1L42 17.5l-7.4 2.4L32 27l-2.6-7.1L22 17.5l7.4-2.4L32 8Z" fill="#f8dc91" />
          <path d="M20 45V20h6v19h15v6H20Z" fill="#f8dc91" />
          <path d="M38 23c5 0 8 3 8 7s-3.2 7.2-8.7 7.2H31V23h7Zm-1 9.1c2 0 3.2-.8 3.2-2.2S39 27.8 37 27.8h-.4v4.3h.4Z" fill="#fff8ec" opacity=".92" />
        </svg>
      </span>
      <span className="whitespace-nowrap">LaBella Lounge</span>
    </span>
  );
}
