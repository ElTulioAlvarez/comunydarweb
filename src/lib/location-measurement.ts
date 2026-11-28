export const deviceTypes = ['desktop', 'mobile', 'tablet', 'unknown'] as const;
export type DeviceType = typeof deviceTypes[number];
export type LocationMeasurement = {
  latitude: number;
  longitude: number;
  accuracy: number;
  deviceType: DeviceType;
  consent: true;
};

const finiteRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;

export function parseMeasurement(value: unknown): LocationMeasurement | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  const p = value as Record<string, unknown>;
  if (p.consent !== true || !finiteRange(p.latitude, -90, 90) ||
    !finiteRange(p.longitude, -180, 180) || !finiteRange(p.accuracy, 0, Number.MAX_VALUE) ||
    typeof p.deviceType !== 'string' || !deviceTypes.includes(p.deviceType as DeviceType)) return null;
  return { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy,
    deviceType: p.deviceType as DeviceType, consent: true };
}

export function bestReading<T extends {accuracy: number}>(previous: T | null, next: T): T {
  return !previous || next.accuracy <= previous.accuracy ? next : previous;
}
