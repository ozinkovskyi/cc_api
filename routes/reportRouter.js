const Router = require('express')
const router = new Router()
const ReportController = require('../controllers/reportController')

router.post('/', ReportController.create)

module.exports = router
