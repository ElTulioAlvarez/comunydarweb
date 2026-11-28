export type Point = { latitude: number; longitude: number };
export type Verdict = 'valid' | 'outside' | 'review';
export function isPoint(value: unknown): value is Point {
  if (!value || typeof value !== 'object') return false;
  const p = value as Point;
  return typeof p.latitude === 'number' && Number.isFinite(p.latitude) && Math.abs(p.latitude) <= 90 &&
    typeof p.longitude === 'number' && Number.isFinite(p.longitude) && Math.abs(p.longitude) <= 180;
}
export function distanceMeters(a: Point, b: Point): number {
  const rad = Math.PI / 180;
  const x = Math.sin((b.latitude - a.latitude) * rad / 2) ** 2 +
    Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin((b.longitude - a.longitude) * rad / 2) ** 2;
  return 6371008.8 * 2 * Math.asin(Math.sqrt(Math.max(0, Math.min(1, x))));
}
export function evaluate(distance: number, accuracy: number, radius: number, maxAccuracy: number): Verdict {
  if (accuracy > maxAccuracy) return 'review';
  if (distance + accuracy <= radius) return 'valid';
  if (distance - accuracy > radius) return 'outside';
  return 'review';
}
