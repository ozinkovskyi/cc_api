const ApiError = require('../error/ApiError')
const { PAGE_NOT_FOUND } = require('../constants/errorMessages')

function notFoundHandler(req, res, next) {
  next(ApiError.notFound(PAGE_NOT_FOUND))
}

module.exports = notFoundHandler
