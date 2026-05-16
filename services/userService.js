const { User, Profile } = require('../db/models/entities')
const ApiError = require('../error/ApiError')
const bcrypt = require('bcrypt')
const uuid = require('uuid')
const mailService = require('./mailService')
const tokenService = require('./tokenService')
const ResetToken = require('../db/models/entities/ResetToken')
const UserDto = require('../dto/userDto')
const ProfileService = require('./profileService')
const {
  INVALID_LINK,
  USER_NONEXISTENT,
  INCORRECT_PASSWORD,
  GOOGLE_AUTH_FAILED,
  USER_EXIST,
  APPLE_AUTH_FAILED,
} = require('../constants/errorMessages')
const {
  SUCCESSFULLY_ACTIVATED_ACCOUNT,
} = require('../constants/successMessages')
const logger = require('../utils/logger')

class UserService {
  async generateToken(user) {
    const userDto = new UserDto(user)
    const tokens = tokenService.generateTokens({ ...userDto })
    await tokenService.saveToken(userDto.id, tokens.refreshToken)
    return {
      ...tokens,
      user: userDto,
    }
  }

  async findUserById(id) {
    try {
      const user = await User.findOne({ where: { id } })

      if (user) {
        return new UserDto(user)
      }

      return user
    } catch (error) {
      console.error('Error during finding user by ID:', error)
      throw ApiError.internal('Failed to retrieve the user by ID')
    }
  }

  async registration(email, password) {
    const existingUser = await User.findOne({ where: { email } })
    if (existingUser) {
      throw ApiError.badRequest(`${USER_EXIST}: ${email}`)
    }
    const hashedPass = await bcrypt.hash(password, 10)
    const activationLink = uuid.v4()
    const user = await User.create({
      email,
      password: hashedPass,
      activationLink,
    })
    await ProfileService.create({
      user_id: user.id,
      avatar: '',
      username: '',
      bio: '',
    })
    await mailService.sendActivationMail(email, `activate/${activationLink}`)
    return this.generateToken(user)
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } })
    if (!user) {
      throw ApiError.notFound(USER_NONEXISTENT)
    }
    const isPassEquals = await bcrypt.compare(password, user.password)
    if (!isPassEquals) {
      throw ApiError.unauthorizedError(INCORRECT_PASSWORD)
    }

    return this.generateToken(user)
  }

  async loginGoogle(payload) {
    const { id_token } = await tokenService.getGoogleTokens(payload.code)
    const { email, name, picture } = await tokenService.verifyGoogleToken(
      id_token
    )

    if (!email) {
      throw ApiError.badRequest(GOOGLE_AUTH_FAILED)
    }

    let user = await User.findOne({ where: { email } })

    if (!user) {
      const activationLink = uuid.v4()

      user = await User.create({
        email,
        password: null,
        activationLink,
      })

      await ProfileService.create({
        user_id: user.id,
        avatar: picture,
        username: name,
        bio: '',
      })

      await mailService.sendActivationMail(email, `activate/${activationLink}`)
    }

    return this.generateToken(user)
  }

  async loginApple(identityToken, { givenName, familyName }) {
    const { email, sub: appleUserId } = await tokenService.verifyAppleToken(
      identityToken
    )

    if (!appleUserId) {
      throw ApiError.badRequest(APPLE_AUTH_FAILED)
    }

    let user = await User.findOne({ where: { appleUserId } })

    if (!user) {
      const activationLink = uuid.v4()

      user = await User.create({
        email,
        password: null,
        activationLink,
        appleUserId,
      })

      await ProfileService.create({
        user_id: user.id,
        avatar: '',
        username: `${givenName ?? ''} ${familyName ?? ''}`.trim(),
        bio: '',
      })

      const isNonAppleEmail = !email.includes('appleid.com')
      if (email && isNonAppleEmail) {
        await mailService.sendActivationMail(
          email,
          `activate/${activationLink}`
        )
      }
    }

    return this.generateToken(user)
  }

  async logout(refreshToken) {
    return await tokenService.removeToken(refreshToken)
  }

  async refresh(refreshToken) {
    if (!refreshToken) {
      throw ApiError.unauthorizedError()
    }
    const userData = tokenService.validateRefreshToken(refreshToken)
    const tokenFromDb = await tokenService.findToken(refreshToken)
    if (!userData || !tokenFromDb) {
      throw ApiError.unauthorizedError()
    }
    const user = await User.findByPk(userData.id)
    return this.generateToken(user)
  }

  async diagnoseRefresh(refreshToken) {
    const steps = []
    const step = (name, ok, detail) => {
      steps.push({ name, ok, ...(detail !== undefined && { detail }) })
      return ok
    }

    if (!step('cookie_present', Boolean(refreshToken))) {
      return { ok: false, failedAt: 'cookie_present', steps }
    }

    const decoded = tokenService.validateRefreshToken(refreshToken)
    if (!step('jwt_valid', Boolean(decoded), decoded ? { id: decoded.id, email: decoded.email } : null)) {
      return { ok: false, failedAt: 'jwt_valid', steps }
    }

    const tokenRow = await tokenService.findToken(refreshToken)
    if (!step('token_in_db', Boolean(tokenRow))) {
      return { ok: false, failedAt: 'token_in_db', steps }
    }

    const user = await User.findByPk(decoded.id)
    if (!step('user_exists', Boolean(user), user ? { id: user.id, email: user.email } : null)) {
      return { ok: false, failedAt: 'user_exists', steps }
    }

    const rotated = await this.generateToken(user)
    step('rotated', true)
    return { ok: true, steps, rotated }
  }

  async activate(activationLink) {
    const user = await User.findOne({ where: { activationLink } })
    if (!user) {
      throw ApiError.badRequest(INVALID_LINK)
    }

    user.activationLink = ''
    user.isActivated = true
    await user.save()
    return { message: SUCCESSFULLY_ACTIVATED_ACCOUNT }
  }

  async findUserByEmail(email) {
    return await User.findOne({ where: { email } })
  }

  async sendPasswordResetMail(email) {
    const user = await this.findUserByEmail(email)
    if (!user) {
      throw ApiError.badRequest(USER_NONEXISTENT)
    }

    const resetToken = tokenService.generatePasswordResetToken({ id: user.id })

    await ResetToken.create({
      user_id: user.id,
      token: resetToken,
      expiresAt: new Date(Date.now() + 3600000),
    })

    await mailService.sendResetPasswordMail(email, resetToken)

    logger.info(`Password reset initiated for email: ${email}`)
  }

  async resetPassword(token, newPassword) {
    const resetToken = await ResetToken.findOne({
      where: { token },
    })

    if (!resetToken) {
      throw ApiError.badRequest('Invalid or expired password reset token.')
    }

    if (new Date() > resetToken.expiresAt) {
      throw ApiError.badRequest('Password reset token has expired.')
    }

    const user = await User.findByPk(resetToken.user_id)
    if (!user) {
      throw ApiError.badRequest('User not found.')
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    user.password = hashedPassword

    await user.save()
    await resetToken.destroy()

    logger.info(`Password reset for user ID: ${user.id}`)
    return { isChangedPass: true, message: 'Password reset successfully!' }
  }

  async deleteUser(userId, refreshToken) {
    try {
      const user = await User.findByPk(userId)

      if (!user) {
        throw ApiError.badRequest(USER_NONEXISTENT)
      }

      await ProfileService.deleteProfile(userId)
      logger.info(`Profile for user ID: ${userId} deletion attempted`)

      await ResetToken.destroy({ where: { user_id: userId } })
      logger.info(`Reset tokens for user ID: ${userId} were deleted`)

      await tokenService.removeToken(refreshToken)
      logger.info(`Refresh token for user ID: ${userId} was removed`)

      await user.destroy()
      logger.info(`User with ID: ${userId} was deleted`)
    } catch (error) {
      logger.error(`Error deleting user with ID: ${userId}: ${error.message}`)
      throw error
    }
  }
}

module.exports = new UserService()
