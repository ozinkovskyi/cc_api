const PassService = require('../services/passService')
const ApiError = require('../error/ApiError')
const {
  INCORRECT_OLD_PASSWORD,
  USER_NOT_FOUND,
} = require('../constants/errorMessages')
const {
  OLD_PASSWORD_VALID,
  PASSWORD_UPDATED,
} = require('../constants/successMessages')

/**
 * Controller for password-related operations.
 * @class PasswordController
 */
class PasswordController {
  /**
   * Validates if the provided old password matches the current user's password.
   * @async
   * @function checkOldPassword
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @param {function} next - Express next middleware function.
   * @returns {Object} Response object containing success status and message.
   * @throws Will throw an error if the old password is incorrect.
   */
  async checkOldPassword(req, res, next) {
    try {
      const { password } = req.body
      const { email } = req.user

      const isValid = await PassService.checkOldPassword(email, password)

      if (!isValid) {
        throw ApiError.badRequest(INCORRECT_OLD_PASSWORD)
      }

      return res.json({
        success: true,
        message: OLD_PASSWORD_VALID,
      })
    } catch (e) {
      next(e)
    }
  }

  /**
   * Updates the user's password.
   * @async
   * @function changePassword
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @param {function} next - Express next middleware function.
   * @returns {Object} Response object containing success status and message.
   * @throws Will throw an error if the user is not found.
   */
  async changePassword(req, res, next) {
    try {
      const data = req.body
      const { email } = req.user

      const user = await PassService.update(email, data)

      if (!user) {
        throw ApiError.badRequest(USER_NOT_FOUND)
      }

      return res.json({
        success: true,
        message: PASSWORD_UPDATED,
      })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new PasswordController()
