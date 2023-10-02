const ProfileService = require('../services/profileService')
const { PROFILE_DELETE } = require('../constants/successMessages')

class ProfileController {
  async create(req, res, next) {
    try {
      const { username, avatar, bio } = req.body
      const user_id = req.user.id
      const profile = await ProfileService.create({
        user_id,
        username,
        avatar,
        bio,
      })
      return res.status(201).json(profile)
    } catch (e) {
      next(e)
    }
  }

  async get(req, res, next) {
    try {
      const user_id = req.user.id
      const profile = await ProfileService.findByUserId(user_id)
      return res.json(profile)
    } catch (e) {
      next(e)
    }
  }

  async update(req, res, next) {
    try {
      const user_id = req.user.id
      const data = req.body
      const profile = await ProfileService.update(user_id, data)
      return res.json(profile)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { user_id } = req.params
      await ProfileService.deleteProfile(user_id)
      return res.json({ message: PROFILE_DELETE })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ProfileController()
