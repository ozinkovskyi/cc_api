const ReportService = require('../services/reportService')

class ReportController {
  async create(req, res, next) {
    try {
      const { title, description } = req.body
      const { id, email } = req.user

      const report = await ReportService.create(title, description, id, email)
      return res.status(201).json(report)
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ReportController()
