const Router = require('express')
const router = new Router()
const ConversationController = require('../controllers/conversationController')

router.post('/', ConversationController.create)
router.get('/', ConversationController.getAll)
router.delete('/', ConversationController.delete)
router.delete('/multiple', ConversationController.deleteMultiple)
router.get('/options', ConversationController.getOptions)
router.get('/preference', ConversationController.getPreferenceOptions)
router.put('/pin', ConversationController.pinConversation)
router.put('/unpin', ConversationController.unpinConversation)

module.exports = router
