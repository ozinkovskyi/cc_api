const Router = require('express')
const router = new Router()
const LikedController = require('../controllers/likedController')

router.post('/', LikedController.create)
router.get('/', LikedController.get)
router.delete('/', LikedController.delete)
router.delete('/multiple', LikedController.deleteMultiple)

module.exports = router
