const Router = require('express')
const router = new Router()
const ConversationController = require('../controllers/conversationController')

router.post('/', ConversationController.create)
router.get('/', ConversationController.getAll)
router.delete('/', ConversationController.delete)
router.get('/options', ConversationController.getOptions)
router.put('/pin', ConversationController.togglePin)

module.exports = router
