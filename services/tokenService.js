const jwt = require('jsonwebtoken')
const { Token } = require('../models/models')

class TokenService {
  generateTokens(payload) {
    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_KEY, {
      expiresIn: '10s',
    })
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_KEY, {
      expiresIn: '30d',
    })

    return {
      accessToken,
      refreshToken,
    }
  }

  validateAccessToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_ACCESS_KEY)
    } catch (e) {
      return null
    }
  }
  validateRefreshToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_REFRESH_KEY)
    } catch (e) {
      return null
    }
  }

  async saveToken(userId, refreshToken) {
    const tokenData = await Token.findOne({ where: { user_id: userId } })
    if (tokenData) {
      tokenData.refreshToken = refreshToken
      return tokenData.save()
    }
    const token = await Token.create({
      user_id: userId,
      refreshToken: refreshToken,
    })
    return token
  }

  async removeToken(refreshToken) {
    return await Token.destroy({
      where: {
        refreshToken,
      },
    })
  }

  async findToken(refreshToken) {
    return await Token.findOne({
      where: {
        refreshToken,
      },
    })
  }
}

module.exports = new TokenService()
