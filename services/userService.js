const { User } = require('../db/models/entities')
const ApiError = require('../error/ApiError')
const bcrypt = require('bcrypt')
const uuid = require('uuid')
const mailService = require('./mailService')
const tokenService = require('./tokenService')
const UserDto = require('../dto/userDto')
const ProfileService = require('./profileService')
const {
  USER_NONEXISTENT,
  INVALID_LINK,
  PASSWORD_MISMATCH,
  SUCCESSFULLY_ACTIVATED_ACCOUNT,
} = require('../constants/errorMessages')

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

  async registration(email, password) {
    const existingUser = await User.findOne({ where: { email } })
    if (existingUser) {
      throw ApiError.badRequest(`User with this ${email} already exists`)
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
      throw ApiError.badRequest(USER_NONEXISTENT)
    }
    const isPassEquals = await bcrypt.compare(password, user.password)
    if (!isPassEquals) {
      throw ApiError.badRequest(PASSWORD_MISMATCH)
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
}

module.exports = new UserService()
