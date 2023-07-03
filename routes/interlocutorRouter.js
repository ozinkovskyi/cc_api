const Router = require('express')
const router = new Router()
const InterlocutorController = require('../controllers/interlocutorController')

router.post('/', InterlocutorController.generateAIResponse)

module.exports = router
