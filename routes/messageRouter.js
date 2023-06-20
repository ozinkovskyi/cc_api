const Router = require('express')
const router = new Router()
const MessageController = require('../controllers/messageController')

router.post('/', MessageController.create)
router.get('/', MessageController.get)
router.delete('/', MessageController.delete)

module.exports = router
