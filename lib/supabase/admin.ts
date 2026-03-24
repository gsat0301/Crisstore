import { createClient } from '@supabase/supabase-js'

/**
 * Admin client with service role key — bypasses Row Level Security.
 * ONLY use this in trusted server-side contexts (API routes, server actions).
 * NEVER expose the service role key to the client.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}
