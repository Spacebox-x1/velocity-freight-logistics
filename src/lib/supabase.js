import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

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
