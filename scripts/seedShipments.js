require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE || process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseServiceRole) {
  console.error('Missing Supabase env vars. Ensure REACT_APP_SUPABASE_URL and SUPABASE_SERVICE_ROLE (or REACT_APP_SUPABASE_ANON_KEY) are set.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceRole);

async function seed() {
  const shipments = [
    {
      tracking_number: 'VFL-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      status: 'in_transit',
      origin: 'Columbus, OH',
      destination: 'Los Angeles, CA',
      current_location: 'Kansas City, MO',
      estimated_delivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      weight: 1250.5,
      dimensions: { length: 120, width: 80, height: 90, unit: 'cm' },
      description: 'Palletized electronics shipment',
      value: 48000.0,
      service_type: 'freight'
    },
    {
      tracking_number: 'VFL-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      status: 'picked_up',
      origin: 'Newark, NJ',
      destination: 'Frankfurt, Germany',
      current_location: 'Newark Airport, NJ',
      estimated_delivery: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
      weight: 320.75,
      dimensions: { length: 180, width: 60, height: 70, unit: 'cm' },
      description: 'Air cargo – medical equipment',
      value: 150000.0,
      service_type: 'air'
    },
    {
      tracking_number: 'VFL-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      status: 'pending',
      origin: 'Shanghai, China',
      destination: 'Seattle, WA',
      current_location: null,
      estimated_delivery: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      weight: 8200,
      dimensions: { length: 220, width: 200, height: 180, unit: 'cm' },
      description: 'Sea cargo – furnishings',
      value: 98000.0,
      service_type: 'sea'
    }
  ];

  const { data, error } = await supabase.from('shipments').insert(shipments).select();

  if (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }

  console.log(`Inserted ${data.length} shipments:`);
  for (const s of data) {
    console.log(`- ${s.tracking_number} (${s.status}) ${s.origin} → ${s.destination}`);
  }
}

seed();
