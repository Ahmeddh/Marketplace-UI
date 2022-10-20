import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const supabase = createClient(
  'https://itdyltnxdajherdonkbr.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZHlsdG54ZGFqaGVyZG9ua2JyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NjQxNzk5NzcsImV4cCI6MTk3OTc1NTk3N30.cduHkCiNMjlGxYozb7YbH_Ei21voWzbaQyM1n1RTdRo',
)

export { supabase }
