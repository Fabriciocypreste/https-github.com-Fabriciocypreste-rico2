import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Variáveis de ambiente do Supabase não estão definidas. A funcionalidade de banco de dados está desativada.");
}

export const supabase = createClient(supabaseUrl!, supabaseAnonKey!);
