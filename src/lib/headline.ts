/** Width of each printable ASCII letter in Mona Sans semibold, in hundredths of the type size. */
const widths = [
  22, 26, 41, 67, 66, 85, 77, 20, 36, 36, 31, 60, 21, 41, 20, 43, 62, 40, 57,
  59, 64, 60, 62, 57, 60, 62, 20, 21, 60, 60, 60, 55, 91, 73, 70, 77, 75, 63,
  62, 81, 79, 28, 41, 71, 57, 91, 78, 80, 67, 84, 72, 66, 63, 73, 74, 100, 74,
  71, 63, 37, 41, 37, 60, 47, 26, 63, 63, 57, 63, 56, 34, 61, 62, 26, 26, 59,
  26, 97, 62, 60, 63, 63, 39, 52, 39, 62, 56, 77, 60, 55, 52, 41, 29, 41, 60,
];
const TRACKING = -3.5;

/** How wide a heading is, in ems, so that its type size can be chosen to fit one line. */
export function headlineEms(text: string) {
  let total = 0;
  for (const letter of text) total += (widths[letter.charCodeAt(0) - 32] ?? 60) + TRACKING;
  // A little to spare, for rounding.
  return Math.ceil(total * 1.015) / 100;
}
