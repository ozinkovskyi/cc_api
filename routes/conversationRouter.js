const Router = require('express')
const router = new Router()
const ConversationController = require('../controllers/conversationController')

router.post('/', ConversationController.create)
router.get('/', ConversationController.get)
router.delete('/', ConversationController.delete)

module.exports = router
