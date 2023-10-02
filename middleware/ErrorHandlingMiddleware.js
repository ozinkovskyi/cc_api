const ApiError = require('../error/ApiError')
const logger = require('../utils/logger')
const { UNEXPECTED_ERROR } = require('../constants/errorMessages')

module.exports = function (err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }

  logger.error(err.stack)

  if (err instanceof ApiError) {
    return res
      .status(err.status)
      .json({ message: err.message, errors: err.errors })
  }

  return res.status(500).json({ message: UNEXPECTED_ERROR })
}
