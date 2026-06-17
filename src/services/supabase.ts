import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ayjmjrvcmcaxocbdiqso.supabase.co';

const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5am1qcnZjbWNheG9jYmRpcXNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMzk0MTYsImV4cCI6MjA5NjcxNTQxNn0.F1AHtTkq_qz8Jwz16j4DGEXKPa1XpTQvOk-6VvlaDrM';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);