const ApiError = require('../error/ApiError')

function notFoundHandler(req, res, next) {
  next(ApiError.notFound('Page not found'))
}

module.exports = notFoundHandler
