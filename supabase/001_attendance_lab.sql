-- Laboratorio aislado; no modifica las tablas ni RPC anteriores.
BEGIN;
CREATE TABLE IF NOT EXISTS public.comunydar_attendance_tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  accuracy_m double precision NOT NULL CHECK (accuracy_m BETWEEN 0 AND 100000),
  center_latitude double precision NOT NULL CHECK (center_latitude BETWEEN -90 AND 90),
  center_longitude double precision NOT NULL CHECK (center_longitude BETWEEN -180 AND 180),
  radius_m integer NOT NULL CHECK (radius_m BETWEEN 5 AND 100),
  max_accuracy_m integer NOT NULL CHECK (max_accuracy_m BETWEEN 1 AND 50),
  distance_m double precision NOT NULL CHECK (distance_m BETWEEN 0 AND 20100000),
  verdict text NOT NULL CHECK (verdict IN ('valid','outside','review')),
  request_ip inet,
  device_type text NOT NULL CHECK (device_type IN ('desktop','mobile','tablet','unknown')),
  consent_version text NOT NULL DEFAULT 'attendance-lab-v1'
);
CREATE INDEX IF NOT EXISTS comunydar_attendance_tests_created_idx ON public.comunydar_attendance_tests(created_at DESC);
ALTER TABLE public.comunydar_attendance_tests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.comunydar_attendance_tests FROM PUBLIC, anon, authenticated;
GRANT INSERT, SELECT ON public.comunydar_attendance_tests TO service_role;

CREATE OR REPLACE FUNCTION public.comunydar_save_attendance_test(
  p_latitude double precision, p_longitude double precision, p_accuracy double precision,
  p_center_latitude double precision, p_center_longitude double precision,
  p_radius integer, p_max_accuracy integer, p_distance double precision,
  p_verdict text, p_ip inet, p_device_type text
) RETURNS TABLE(test_id uuid, registered_at timestamptz)
LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
BEGIN
  -- Límite global para este laboratorio pequeño, atómico incluso en Vercel serverless.
  PERFORM pg_catalog.pg_advisory_xact_lock(942086315::bigint);
  IF (SELECT count(*) FROM public.comunydar_attendance_tests WHERE created_at >= now() - interval '1 minute') >= 30 THEN
    RAISE EXCEPTION 'Rate limit';
  END IF;
  RETURN QUERY INSERT INTO public.comunydar_attendance_tests AS t
    (latitude,longitude,accuracy_m,center_latitude,center_longitude,radius_m,max_accuracy_m,distance_m,verdict,request_ip,device_type)
    VALUES (p_latitude,p_longitude,p_accuracy,p_center_latitude,p_center_longitude,p_radius,p_max_accuracy,p_distance,p_verdict,p_ip,p_device_type)
    RETURNING t.id,t.created_at;
END;
$$;
REVOKE ALL ON FUNCTION public.comunydar_save_attendance_test(double precision,double precision,double precision,double precision,double precision,integer,integer,double precision,text,inet,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.comunydar_save_attendance_test(double precision,double precision,double precision,double precision,double precision,integer,integer,double precision,text,inet,text) TO service_role;
COMMIT;
