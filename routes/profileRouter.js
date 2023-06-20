const Router = require('express')
const router = new Router()
const ProfileController = require('../controllers/profileController')

router.post('/', ProfileController.create)
router.get('/', ProfileController.get)
router.put('/', ProfileController.update)
router.delete('/', ProfileController.delete)

module.exports = router
