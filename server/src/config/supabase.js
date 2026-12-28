const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY;

let supabase = null;

if (supabaseUrl && supabaseKey && !supabaseUrl.includes('your-project-id') && !supabaseUrl.includes('xyzexample')) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log('✅ Supabase Client Initialized successfully');
  } catch (error) {
    console.error('Failed to initialize Supabase client.');
  }
} else {
  console.warn('⚠️ Supabase credentials not fully configured in .env. Contact submissions are disabled.');
}

module.exports = { supabase };
