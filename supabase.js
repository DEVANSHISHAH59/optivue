require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!url || !secretKey) {
  console.warn('Supabase env vars not set — running in static-data mode.');
}

const supabaseAdmin = (url && secretKey)
  ? createClient(url, secretKey)
  : null;

const supabasePublic = (url && publishableKey)
  ? createClient(url, publishableKey)
  : null;

module.exports = { supabaseAdmin, supabasePublic };
