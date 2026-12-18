export const outExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

export const smooth = (t: number) => t * t * (3 - 2 * t);
