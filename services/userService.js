const { User } = require('../models/models')
const ApiError = require('../error/ApiError')
const bcrypt = require('bcrypt')
const uuid = require('uuid')
const mailService = require('./mailService')
const tokenService = require('./tokenService')
const UserDto = require('../dto/userDto')

class UserService {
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
    await mailService.sendActivationMail(
      email,
      `${process.env.API_URL}/api/activate/${activationLink}`
    )
    const userDto = new UserDto(user)
    const tokens = tokenService.generateTokens({ ...userDto })
    await tokenService.saveToken(userDto.id, tokens.refreshToken)
    return {
      ...tokens,
      user: userDto,
    }
  }

  login(req, res) {}

  logout(req, res) {}

  async activate(activationLink) {
    const user = await User.findOne({ where: { activationLink } })
    if (!user) {
      throw new ApiError.badRequest('user does not exist')
    }
    user.isActivated = true
    await user.save()
  }

  auth(req, res, next) {
    const { id } = req.query
    if (!id) {
      return next(ApiError.badRequest('id does not exist'))
    }
    res.json(id)
  }
}

module.exports = new UserService()
