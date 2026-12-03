import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const DEMO_STUDENT_ID = '11111111-1111-4111-8111-111111111101';
export const DEMO_COUNSELOR_ID = '22222222-2222-4222-8222-222222222201';
