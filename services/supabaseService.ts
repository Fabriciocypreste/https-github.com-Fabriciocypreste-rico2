import { createClient, SupabaseClient } from '@supabase/supabase-js';

// As credenciais do Supabase foram inseridas diretamente para garantir a funcionalidade.
const supabaseUrl = 'https://zegpbpcatolpqfwvbnar.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplZ3BicGNhdG9scHFmd3ZibmFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwNDgxNDIsImV4cCI6MjA3NDYyNDE0Mn0.WObC1Df6iQulRhwL-r8yf_5toEsUGVd8KtsiYWCYt9E';

const initializeSupabase = (): SupabaseClient | null => {
    try {
        if (supabaseUrl && supabaseAnonKey) {
            return createClient(supabaseUrl, supabaseAnonKey);
        }
        return null;
    } catch (error) {
        console.error("Erro inesperado ao criar o cliente Supabase:", error);
        return null;
    }
};

// Inicializa o cliente.
export const supabase = initializeSupabase();

// Regista uma mensagem clara se a inicialização falhar por qualquer motivo.
if (!supabase) {
    console.warn("As credenciais do Supabase não estão definidas ou são inválidas. A funcionalidade de banco de dados está desativada.");
}
