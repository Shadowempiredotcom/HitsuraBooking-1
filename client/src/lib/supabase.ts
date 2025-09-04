import { createClient } from '@supabase/supabase-js';

// For now, use the values directly 
const supabaseUrl = 'https://dcbbvzhzseidrfdjslku.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRjYmJ2emh6c2VpZHJmZGpzbGt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5NzAwODQsImV4cCI6MjA3MjU0NjA4NH0.cQLLkUP-rgy2Np9SsC9vspiy-7r-vHZuHetuQSib2zA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);