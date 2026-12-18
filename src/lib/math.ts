export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
