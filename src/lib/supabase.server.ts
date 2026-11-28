import { createClient } from '@supabase/supabase-js';

export function getSupabaseServer() {
    const url =
        process.env.SUPABASE_URL ??
        import.meta.env.SUPABASE_URL;

    const key =
        process.env.SUPABASE_SECRET_KEY ??
        import.meta.env.SUPABASE_SECRET_KEY;

    if (!url || !key) {
        throw new Error(
            'Faltan las credenciales de Supabase'
        );
    }

    return createClient(url, key, {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
        }
    });
}
