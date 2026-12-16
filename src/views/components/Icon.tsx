/** Small line icons, drawn on a 24 by 24 grid. */
const paths = {
  search: "M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM15.6 15.6 21 21",
  chevron: "m6 9.5 6 6 6-6",
  check: "m5 12.5 4.5 4.500L19 7.500",
  sliders: "M4 8h9M17 8h3M4 16h3M11 16h9M15 10.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM9 18.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  clock: "M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17ZM12 7.500V12l3 2",
  close: "M6 6l12 12M18 6 6 18",
  mail: "M4.500 5.500h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM4 7l8 6 8-6",
  pin: "M12 21s7-6 7-11.500a7 7 0 1 0-14 0C5 15 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  phone: "M5 3.5h3.6l1.8 4.6-2.3 1.7a13 13 0 0 0 6.1 6.1l1.7-2.3 4.6 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.4 16.4 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z",
  facebook: "M14 21v-7.500h2.800l.5-3.300H14V8.200c0-1 .4-1.800 1.900-1.800h1.600V3.500c-.5-.1-1.400-.2-2.300-.2-2.700 0-4.500 1.600-4.500 4.500v2.400H7.800v3.300h2.900V21",
  linkedin: "M5 9.500V20M5 5v.1M10 20V9.500M10 14c0-2.800 1.800-4.600 4.300-4.600S19 11 19 14v6",
} as const;

export function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
