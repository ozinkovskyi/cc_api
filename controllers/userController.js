const ApiError = require('../error/ApiError')
const UserService = require('../services/userService')
const { validationResult } = require('express-validator')
const {
  LOGGED_OUT,
  EMAIL_EXIST,
  SUCCESSFULLY_DELETED_ACCOUNT,
} = require('../constants/successMessages')
const {
  VALIDATION_ERR,
  USER_ID_REQUIRED,
  REFRESH_TOKEN_MISSING,
} = require('../constants/errorMessages')
const ProfileService = require('../services/profileService')

class UserController {
  async registration(req, res, next) {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return next(ApiError.badRequest(VALIDATION_ERR, errors.array()))
      }

      const { email, password } = req.body
      const userData = await UserService.registration(email, password)
      res.cookie('refreshToken', userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      return res.json(userData)
    } catch (e) {
      next(e)
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body
      const userData = await UserService.login(email, password)
      res.cookie('refreshToken', userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      return res.json(userData)
    } catch (e) {
      next(e)
    }
  }

  async loginGoogle(req, res, next) {
    try {
      const { payload } = req.body
      const userData = await UserService.loginGoogle(payload)
      res.cookie('refreshToken', userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      return res.json(userData)
    } catch (e) {
      next(e)
    }
  }

  async loginApple(req, res, next) {
    try {
      const { identityToken, fullName } = req.body
      const userData = await UserService.loginApple(identityToken, fullName)
      res.cookie('refreshToken', userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      return res.json(userData)
    } catch (e) {
      next(e)
    }
  }
  async logout(req, res, next) {
    try {
      const { refreshToken } = req.cookies
      await UserService.logout(refreshToken)
      res.clearCookie('refreshToken')
      return res.status(200).send({ message: LOGGED_OUT })
    } catch (e) {
      next(e)
    }
  }

  async activate(req, res, next) {
    try {
      const activationLink = req.params.link
      const data = await UserService.activate(activationLink)
      return res.json(data)
    } catch (e) {
      next(e)
    }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.cookies
      const userData = await UserService.refresh(refreshToken)
      res.cookie('refreshToken', userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      return res.json(userData)
    } catch (e) {
      next(e)
    }
  }

  async testRefresh(req, res, next) {
    try {
      const report = await UserService.diagnoseRefresh(req.cookies.refreshToken)
      if (report.rotated) {
        res.cookie('refreshToken', report.rotated.refreshToken, {
          maxAge: 30 * 24 * 60 * 60 * 1000,
          httpOnly: true,
        })
      }
      return res.json(report)
    } catch (e) {
      next(e)
    }
  }

  async sendResetPasswordMail(req, res, next) {
    try {
      const { email } = req.query

      await UserService.sendPasswordResetMail(email)
      return res.status(200).json({ isExist: true, message: EMAIL_EXIST })
    } catch (e) {
      next(e)
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body

      if (!token || !newPassword) {
        return next(ApiError.badRequest('Token and newPassword are required'))
      }

      const response = await UserService.resetPassword(token, newPassword)
      return res.status(200).json(response)
    } catch (e) {
      next(e)
    }
  }

  async getUser(req, res, next) {
    try {
      const user_id = req.user.id
      const user = await UserService.findUserById(user_id)
      return res.json(user)
    } catch (e) {
      next(e)
    }
  }

  async deleteUser(req, res, next) {
    try {
      const { refreshToken } = req.cookies

      if (!refreshToken) {
        return next(ApiError.badRequest(REFRESH_TOKEN_MISSING))
      }
      const userId = req.user.id

      if (!userId) {
        return next(ApiError.badRequest(USER_ID_REQUIRED))
      }

      await UserService.deleteUser(userId, refreshToken)
      res.clearCookie('refreshToken')

      return res
        .status(200)
        .json({ isDeleted: true, message: SUCCESSFULLY_DELETED_ACCOUNT })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new UserController()
