const Router = require('express')
const userRouter = require('./userRouter')
const profileRouter = require('./profileRouter')
const conversationRouter = require('./conversationRouter')
const messageRouter = require('./messageRouter')
const interlocutorRouter = require('./interlocutorRouter')
const passwordRouter = require('./passwordRouter')
const reportRouter = require('./reportRouter')
const authMiddleware = require('../middleware/authMiddleware')

const router = new Router()

router.use('/user', userRouter)
router.use('/profile', authMiddleware, profileRouter)
router.use('/conversation', authMiddleware, conversationRouter)
router.use('/message', authMiddleware, messageRouter)
router.use('/interlocutor', authMiddleware, interlocutorRouter)
router.use('/report', authMiddleware, reportRouter)
router.use('/password', authMiddleware, passwordRouter)

module.exports = router
