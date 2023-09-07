const { Report } = require('../db/models/entities')

class ReportService {
  async create(title, description, reported_by, reporter_email) {
    return await Report.create({
      title,
      description,
      reported_by,
      reporter_email,
    })
  }
}

module.exports = new ReportService()
