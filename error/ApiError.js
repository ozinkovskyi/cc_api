const {
  NAME_NOT_EXIST,
  USER_UNAUTHORIZED, VIOLATED_ERROR,
} = require('../constants/errorMessages')
class ApiError extends Error {
  constructor(status, message, errors = []) {
    super()
    this.status = status
    this.message = message
    this.errors = errors
  }

  static unauthorizedError(message = USER_UNAUTHORIZED, errors = []) {
    return new ApiError(401, message, errors)
  }

  static badRequest(message, errors = []) {
    return new ApiError(400, message, errors)
  }

  static nameDoesntExist(message = NAME_NOT_EXIST, errors = []) {
    return new ApiError(400, message, errors)
  }

  static violatedContent(message = VIOLATED_ERROR, errors = []) {
    return new ApiError(403, message, errors)
  }

  static internal(message, errors = []) {
    return new ApiError(500, message, errors)
  }

  static forbidden(message) {
    return new ApiError(403, message)
  }

  static notFound(message) {
    return new ApiError(404, message)
  }
}

module.exports = ApiError
