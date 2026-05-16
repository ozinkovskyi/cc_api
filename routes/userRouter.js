const Router = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const router = new Router()
const userController = require('../controllers/userController')
const {
  validateEmail,
  validatePassword,
} = require('../middleware/validationMiddleware')

router.get('/', authMiddleware, userController.getUser)
router.delete('/', authMiddleware, userController.deleteUser)
router.get('/refresh', authMiddleware, userController.refresh)
router.get('/refresh/test', userController.testRefresh)
router.get('/activate/:link', userController.activate)
router.get('/recovery', validateEmail, userController.sendResetPasswordMail)
router.post('/login', validateEmail, validatePassword, userController.login)
router.post('/login/google', authMiddleware, userController.loginGoogle)
router.post('/login/apple', validateEmail, userController.loginApple)
router.post('/logout', authMiddleware, userController.logout)
router.post('/reset', validatePassword, userController.resetPassword)
router.post(
  '/registration',
  validateEmail,
  validatePassword,
  userController.registration
)

module.exports = router
