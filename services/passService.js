const { User } = require('../db/models/entities')
const bcrypt = require('bcrypt')
const ApiError = require('../error/ApiError')
const { USER_NONEXISTENT } = require('../constants/errorMessages')

class PasswordService {
  /**
   * Fetch the user by email
   * @param {string} email - user's email address
   * @return {object|null} user - fetched user or null
   */
  async fetchUserByEmail(email) {
    return await User.findOne({ where: { email } })
  }

  /**
   * Checks if the provided password matches the stored password for the given email.
   * @param {string} email - user's email address
   * @param {string} password - plain text password
   * @return {boolean} - true if password matches, false otherwise
   */
  async checkOldPassword(email, password) {
    const user = await this.fetchUserByEmail(email)
    if (!user) {
      throw ApiError.badRequest(USER_NONEXISTENT)
    }

    return bcrypt.compare(password, user.password)
  }

  /**
   * Updates user's password (and hint if provided).
   * @param {string} email - user's email address
   * @param {object} data - object containing new password and hint
   * @return {object} user - updated user object
   */
  async update(email, data) {
    const user = await this.fetchUserByEmail(email)
    if (!user) {
      throw ApiError.badRequest(USER_NONEXISTENT)
    }

    const hashedPassword = await this.hashPassword(data.password)
    user.password = hashedPassword
    user.hint = data.hint

    await user.save()
    return user
  }

  /**
   * Hashes the provided password.
   * @param {string} password - plain text password
   * @return {string} - hashed password
   */
  async hashPassword(password) {
    return bcrypt.hash(password, 10)
  }
}

module.exports = new PasswordService()
