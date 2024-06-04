const jwt = require('jsonwebtoken')
const { Token } = require('../db/models/entities')
const { OAuth2Client } = require('google-auth-library')
const appleSignin = require('apple-signin-auth')
const ApiError = require('../error/ApiError')
const { INVALID_APPLE_ID_TOKEN } = require('../constants/errorMessages')

const client = new OAuth2Client(
  process.env.GOOGLE_CLOUD_CLIEND_ID,
  process.env.GOOGLE_CLOUD_CLIEND_SECRET,
  process.env.GOOGLE_CLOUD_CLIEND_REDIRECT_URI
)

const BUNDLE_ID = process.env.BUNDLE_APPLE_ID
class TokenService {
  generateTokens(payload) {
    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_KEY, {
      //TODO:: temporary changed for better testing | overwrite as 10s after testing
      expiresIn: '30d',
    })
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_KEY, {
      expiresIn: '30d',
    })

    return {
      accessToken,
      refreshToken,
    }
  }

  generatePasswordResetToken(id) {
    return jwt.sign({ id }, process.env.JWT_RESET_PASSWORD_KEY, {
      expiresIn: '1h',
    })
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

  validatePasswordResetToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_RESET_PASSWORD_KEY)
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

  async getGoogleTokens(code) {
    const { tokens } = await client.getToken(code)
    return tokens
  }

  async verifyGoogleToken(idToken) {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLOUD_CLIEND_ID,
    })

    const { email, name, picture, sub } = ticket.getPayload()
    return {
      email,
      name,
      picture,
      userId: sub,
    }
  }

  async verifyAppleToken(idToken) {
    try {
      return await appleSignin.verifyIdToken(idToken, {
        audience: BUNDLE_ID,
        ignoreExpiration: true,
      })
    } catch (e) {
      throw ApiError.badRequest(INVALID_APPLE_ID_TOKEN, [...e])
    }
  }
}

module.exports = new TokenService()
