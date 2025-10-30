// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://edtjbcxawaahanhjqyhk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkdGpiY3hhd2FhaGFuaGpxeWhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3NjI5MjAsImV4cCI6MjA3NzMzODkyMH0.u_gjYP81BgKhPGyoBN40xmdunaw68FF2_821amroUrY'; // Usa la clave pública (anon)

export const supabase = createClient(supabaseUrl, supabaseKey);
