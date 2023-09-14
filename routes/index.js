const Router = require('express')
const userRouter = require('./userRouter')
const profileRouter = require('./profileRouter')
const conversationRouter = require('./conversationRouter')
const messageRouter = require('./messageRouter')
const interlocutorRouter = require('./interlocutorRouter')
const reportRouter = require('./reportRouter')
const { body } = require('express-validator')
const authMiddleware = require('../middleware/authMiddleware')

const router = new Router()

router.use(
  '/user',
  body('email').isEmail(),
  body('password').isLength({ min: 3, max: 32 }),

  userRouter
)
router.use('/profile', authMiddleware, profileRouter)
router.use('/conversation', authMiddleware, conversationRouter)
router.use('/message', authMiddleware, messageRouter)
router.use('/interlocutor', authMiddleware, interlocutorRouter)
router.use('/report', authMiddleware, reportRouter)

module.exports = router
