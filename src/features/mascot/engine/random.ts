export interface Range {
  min: number;
  max: number;
}

export function pickBetween({ min, max }: Range): number {
  return min + Math.random() * (max - min);
}
