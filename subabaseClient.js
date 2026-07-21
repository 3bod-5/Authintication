require('dotenv').config()

const { createClient } = require('@supabase/supabase-js')

// Regular client — used for signup/login/getUser (anon key, safe to expose)
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
)

// ✅ CORRECT — key is the 2nd argument, options is 3rd
const supabaseAdmin = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
)
module.exports = { supabase, supabaseAdmin }