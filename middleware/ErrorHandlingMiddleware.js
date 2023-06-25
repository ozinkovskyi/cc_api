const ApiError = require('../error/ApiError')
const winston = require('winston')

module.exports = function (err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }

  winston.error(err.stack)

  if (err instanceof ApiError) {
    return res
      .status(err.status)
      .json({ message: err.message, errors: err.errors })
  }

  return res.status(500).json({ message: 'Unexpected error' })
}
