-- Laboratorio de medición, sin geocercas. Independiente de las tablas previas.
BEGIN;
CREATE TABLE IF NOT EXISTS public.comunydar_location_measurements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  accuracy_m double precision NOT NULL CHECK (accuracy_m >= 0 AND accuracy_m < 'Infinity'::double precision),
  request_ip inet,
  device_type text NOT NULL CHECK (device_type IN ('desktop','mobile','tablet','unknown')),
  consent_version text NOT NULL DEFAULT 'location-measurement-v1'
);
CREATE INDEX IF NOT EXISTS comunydar_location_measurements_created_idx
ON public.comunydar_location_measurements(created_at DESC);
ALTER TABLE public.comunydar_location_measurements ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.comunydar_location_measurements FROM PUBLIC, anon, authenticated;
GRANT INSERT, SELECT ON public.comunydar_location_measurements TO service_role;

CREATE OR REPLACE FUNCTION public.comunydar_save_location_measurement(
  p_latitude double precision, p_longitude double precision,
  p_accuracy double precision, p_ip inet, p_device_type text
) RETURNS TABLE(measurement_id uuid, registered_at timestamptz)
LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
BEGIN
  -- Límite global del laboratorio, no un filtro de precisión.
  PERFORM pg_catalog.pg_advisory_xact_lock(942086316::bigint);
  IF (SELECT count(*) FROM public.comunydar_location_measurements
      WHERE created_at >= now() - interval '1 minute') >= 30 THEN
    RAISE EXCEPTION 'Rate limit';
  END IF;
  RETURN QUERY INSERT INTO public.comunydar_location_measurements AS t
    (latitude, longitude, accuracy_m, request_ip, device_type)
    VALUES (p_latitude, p_longitude, p_accuracy, p_ip, p_device_type)
    RETURNING t.id, t.created_at;
END;
$$;
REVOKE ALL ON FUNCTION public.comunydar_save_location_measurement(double precision,double precision,double precision,inet,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.comunydar_save_location_measurement(double precision,double precision,double precision,inet,text) TO service_role;
COMMIT;
