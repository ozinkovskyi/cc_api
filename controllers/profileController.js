const ProfileService = require('../services/ProfileService')
const ProfileDto = require('../dto/profileDto')

class ProfileController {
  async create(req, res, next) {
    try {
      const { username, avatar, bio } = req.body
      const user_id = req.user.id
      const profile = await ProfileService.create(
        user_id,
        username,
        avatar,
        bio
      )
      return res.status(201).json(profile)
    } catch (e) {
      next(e)
    }
  }

  async get(req, res, next) {
    try {
      const user_id = req.user.id
      const profileModel = await ProfileService.getByUserId(user_id)
      const profileDto = new ProfileDto(profileModel)
      return res.json(profileDto)
    } catch (e) {
      next(e)
    }
  }

  async update(req, res, next) {
    try {
      const user_id = req.user.id
      const newData = req.body
      const profile = await ProfileService.update(user_id, newData)
      return res.json(profile)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { user_id } = req.params
      await ProfileService.deleteProfile(user_id)
      return res.json({ message: 'Profile successfully deleted' })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ProfileController()
