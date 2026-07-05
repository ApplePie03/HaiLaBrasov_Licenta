import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ziembegarpvsotakuamr.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InppZW1iZWdhcnB2c290YWt1YW1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwOTMzNDMsImV4cCI6MjA5NTY2OTM0M30.27SMsQJDMTQ7uFMoxEIhJjZkXh-F_KyTjV5_nmJnwj0";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
