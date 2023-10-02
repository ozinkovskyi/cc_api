const express = require('express')
const PassController = require('../controllers/passController')
const { validatePassword } = require('../middleware/validationMiddleware')
const router = express.Router()

router.post('/check', validatePassword, PassController.checkOldPassword)
router.put('/change', validatePassword, PassController.changePassword)

module.exports = router
