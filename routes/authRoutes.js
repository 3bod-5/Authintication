const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const { requireAuth } = require('../middleware/authMiddleware')

router.post('/signup', authController.signup)
router.post('/login', authController.login)
router.post('/logout', requireAuth, authController.logout)

router.get('/public', authController.publicInfo)
router.get('/private', requireAuth, authController.privateInfo)

module.exports = router