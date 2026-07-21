const { supabase, supabaseAdmin } = require('../subabaseClient')

exports.signup = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' })
    }
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return res.status(400).json({ error: error.message })
    res.status(201).json({ user: data.user, session: data.session })
}

exports.login = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' })
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return res.status(401).json({ error: error.message })
    res.status(200).json({ user: data.user, session: data.session })
}

// POST /logout — revoke the *specific* token that was presented
exports.logout = async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
        return res.status(400).json({ error: 'No token provided' })
    }

    // Uses the service_role key admin client (see below) to revoke this session
    const { error } = await supabaseAdmin.auth.admin.signOut(token)

    if (error) {
        return res.status(400).json({ error: error.message })
    }
    res.status(200).json({ message: 'Logged out' })
}

// GET /public — no auth required
exports.publicInfo = async (req, res) => {
    res.status(200).json({ message: 'Hello stranger! this information is public' })
}

// GET /private — requires requireAuth middleware
exports.privateInfo = async (req, res) => {
    res.status(200).json({ message: `Hello ${req.user.email}, this is private!`, user: req.user })
}