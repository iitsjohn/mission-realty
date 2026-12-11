/** Public browser configuration only. Never place a Supabase service role key here. */
export const backendConfig = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? "",
};

export const isBackendConfigured = Boolean(
  backendConfig.supabaseUrl && backendConfig.supabaseAnonKey,
);
