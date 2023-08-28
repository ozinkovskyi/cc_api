class ApiError extends Error {
  constructor(status, message, errors = []) {
    super()
    this.status = status
    this.message = message
    this.errors = errors
  }

  static unauthorizedError(message = 'User does not authorized', errors = []) {
    return new ApiError(401, message, errors)
  }

  static badRequest(message, errors = []) {
    return new ApiError(400, message, errors)
  }

  static nameDoesntExist(message = 'Name does not exist.', errors = []) {
    return new ApiError(400, message, errors)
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
