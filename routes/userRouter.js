const Router = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const router = new Router()
const userController = require('../controllers/userController')
const {
  validateEmail,
  validatePassword,
} = require('../middleware/validationMiddleware')

router.post(
  '/registration',
  validateEmail,
  validatePassword,
  userController.registration
)
router.post('/login', validateEmail, validatePassword, userController.login)
router.get('/activate/:link', userController.activate)
router.post('/logout', authMiddleware, userController.logout)
router.get('/refresh', authMiddleware, userController.refresh)

module.exports = router
