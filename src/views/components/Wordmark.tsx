/** The academy's name, with the graduation cap from its logo. Replace with the official logo file if preferred. */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className={light ? "size-9" : "size-8 nav:max-lg:size-7"} aria-hidden="true">
        <rect width="40" height="40" rx="12" fill={light ? "#FFFFFF" : "#1F55F0"} />
        <g fill={light ? "#1F55F0" : "#FFFFFF"}>
          <path d="M20 9.500 35 16.500 20 23.500 5 16.500Z" />
          <path d="M11.500 21.300v5.200c0 2.300 3.900 4.500 8.500 4.500s8.500-2.200 8.500-4.500v-5.200L20 25.300Z" />
        </g>
        <path d="M33 17.500v8.500" stroke="#FFC247" strokeWidth="2" strokeLinecap="round" />
        <circle cx="33" cy="27.500" r="1.800" fill="#FFC247" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display font-semibold tracking-[-0.045em] ${light ? "text-2xl" : "text-[1.3125rem] nav:max-lg:text-[1.125rem]"}`}>
          <span className={light ? "" : "text-blue"}>HAS</span>forall
        </span>
      </span>
    </span>
  );
}
