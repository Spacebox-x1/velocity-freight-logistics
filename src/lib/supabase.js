import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://dwlezcxrwnqunknudpig.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3bGV6Y3hyd25xdW5rbnVkcGlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0ODY0MTIsImV4cCI6MjA3NDA2MjQxMn0.BlMg1sxZsh6dZGMY-ysIpaMPQPsWTuji96pIPx9tF1s'

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database table names
export const TABLES = {
  USERS: 'users',
  SHIPMENTS: 'shipments',
  TRACKING_EVENTS: 'tracking_events',
  CONTACT_MESSAGES: 'contact_messages',
  TESTIMONIALS: 'testimonials',
  SERVICES: 'services'
}
