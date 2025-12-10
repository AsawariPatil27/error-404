import { createClient } from '@supabase/supabase-js';



const supabaseUrl = "https://moxvgzytpbgpalzhdqoc.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1veHZnenl0cGJncGFsemhkcW9jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNzUyNzAsImV4cCI6MjA4MDk1MTI3MH0.lknPPPvw_nEbC_eFYGgke3MAuDqJZJ2q3GaDfWsm1sg";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
