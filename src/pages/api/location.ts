import type { APIRoute } from 'astro';
import { createHash, timingSafeEqual } from 'node:crypto';
import { isIP } from 'node:net';
import { getSupabaseServer } from '../../lib/supabase.server';
import { parseMeasurement } from '../../lib/location-measurement';

export const prerender = false;
const json = (body: object, status = 200) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store' }
});
const digest = (value: string) => createHash('sha256').update(value).digest();

export const POST: APIRoute = async (context) => {
  const { request } = context;
  const enabled = process.env.LOCATION_TEST_ENABLED ?? import.meta.env.LOCATION_TEST_ENABLED;
  const code = process.env.ATTENDANCE_TEST_CODE ?? import.meta.env.ATTENDANCE_TEST_CODE;
  if (enabled !== 'true' || !code || code.length < 20 || code.length > 256) {
    return json({error: 'Laboratorio deshabilitado o sin código de acceso.'}, 503);
  }
  const allowed = ['https://comuny-dar.com', 'https://www.comuny-dar.com'];
  if (import.meta.env.DEV) allowed.push('http://localhost:4321', 'http://127.0.0.1:4321');
  const origin = request.headers.get('origin');
  if (!origin || !allowed.includes(origin)) return json({error: 'Origen no autorizado.'}, 403);
  const provided = request.headers.get('x-attendance-test-code') ?? '';
  if (provided.length > 256 || !timingSafeEqual(digest(code), digest(provided))) {
    return json({error: 'Código de acceso incorrecto.'}, 401);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json({error: 'Formato inválido.'}, 415);
  }
  let raw: string;
  let payload: unknown;
  try {
    raw = await request.text();
    if (raw.length > 2048) return json({error: 'Solicitud demasiado grande.'}, 413);
    payload = JSON.parse(raw);
  } catch { return json({error: 'JSON inválido.'}, 400); }
  const measurement = parseMeasurement(payload);
  if (!measurement) return json({error: 'Medición o consentimiento inválidos.'}, 400);

  // En Vercel, usar la IP que entrega su proxy de confianza. No aceptar IP del cuerpo.
  // En desarrollo, no confiar en cabeceras reenviadas por el cliente.
  let source: string | undefined;
  if (import.meta.env.DEV) {
    try { source = context.clientAddress; } catch { /* IP no disponible */ }
  } else if (process.env.VERCEL === '1') {
    source = (request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for'))?.trim();
  }
  const ip = source && isIP(source) ? source : null;
  try {
    const { data, error } = await getSupabaseServer().rpc('comunydar_save_location_measurement', {
      p_latitude: measurement.latitude,
      p_longitude: measurement.longitude,
      p_accuracy: measurement.accuracy,
      p_ip: ip,
      p_device_type: measurement.deviceType
    });
    if (error) {
      if (error.code === 'P0001') return json({error: 'Límite temporal de pruebas alcanzado. Intenta en un minuto.'}, 429);
      console.error('Location measurement RPC error:', error.code || 'connection');
      return json({error: 'No se pudo guardar la medición. Comprueba la migración SQL y la conexión.'}, 500);
    }
    const row = Array.isArray(data) ? data[0] : data;
    if (!row?.measurement_id || !row?.registered_at) return json({error: 'Respuesta inesperada de Supabase.'}, 500);
    return json({ success: true, id: row.measurement_id, createdAt: row.registered_at, ipRecorded: ip !== null }, 201);
  } catch {
    return json({error: 'Error de configuración o conexión con Supabase.'}, 500);
  }
};
