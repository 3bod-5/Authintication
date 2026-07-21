const express = require('express')
const app = express()
const authMiddleware = require('./middleware/authMiddleware')
app.use(express.json())

const authRouter = require('./routes/authRoutes')
app.use('/auth',authRouter)

app.listen(3000, () => console.log('Server running on port 3000'))
