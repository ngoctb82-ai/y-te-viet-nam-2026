/**
 * Pure interpolation and formatting helpers for editorial data animations.
 */

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeOutQuart(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 4);
}

export function interpolateCountValue(
  target: number,
  progress: number,
  easing: (t: number) => number = easeOutCubic
): number {
  if (!Number.isFinite(target)) return 0;
  if (progress <= 0) return 0;
  if (progress >= 1) return target;
  return target * easing(progress);
}

export function formatAnimatedNumber(
  value: number,
  decimals: number = 0,
  locale: string = 'vi-VN'
): string {
  const safeVal = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safeVal);
}
