import { createClient } from '@supabase/supabase-js'

// Remove accidental leading/trailing whitespace from URL
const supabaseUrl = 'https://kpqtyyklvxlgwxqerbws.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtwcXR5eWtsdnhsZ3d4cWVyYndzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5MzU0MzAsImV4cCI6MjA4NzUxMTQzMH0.oVC5t17H7lgDIoUjvzNVGF5fBai2Qw2aLLwFSLp_NcM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)