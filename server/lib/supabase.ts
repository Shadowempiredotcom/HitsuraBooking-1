import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.DATABASE_URL?.split('@')[1]?.split('/')[0] 
  ? `https://${process.env.DATABASE_URL.split('@')[1].split('/')[0].split('.')[0]}.supabase.co`
  : '';

const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);