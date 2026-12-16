const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export const formatNumber = (value: number) => rupees.format(value);
export const formatPrice = (value: number) => (value === 0 ? "Free" : `₹${rupees.format(value)}`);
export const plural = (count: number, word: string) =>
  `${formatNumber(count)} ${word}${count === 1 ? "" : "s"}`;
