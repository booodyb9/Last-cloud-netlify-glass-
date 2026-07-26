/**
 * Single place that reads import.meta.env. Every other module imports
 * from here instead of touching import.meta.env directly, so env usage
 * stays auditable and typed in one file.
 */
function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". ` +
      `Copy .env.example to .env and fill in your Supabase project values.`
    );
  }
  return value;
}

export const env = {
  supabaseUrl: required('VITE_SUPABASE_URL', import.meta.env.VITE_SUPABASE_URL),
  supabaseAnonKey: required('VITE_SUPABASE_ANON_KEY', import.meta.env.VITE_SUPABASE_ANON_KEY),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const;
