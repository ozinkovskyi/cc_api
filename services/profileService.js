const { Profile } = require('../db/models/entities')
const ApiError = require('../error/ApiError')

class ProfileService {
  async create(user_id, username, avatar, bio) {
    try {
      const profile = await Profile.create({ user_id, username, avatar, bio })
      return profile
    } catch (error) {
      console.error('Error details:', error)
      throw new Error(`Failed to create a profile: ${error}`)
    }
  }

  async getByUserId(user_id) {
    try {
      console.log(user_id, 'user_id<<<<<<getByUserId')
      const profile = await Profile.findOne({ where: { user_id } })
      if (!profile) {
        throw new Error('Profile not found')
      }
      return profile
    } catch (error) {
      throw ApiError.internal('Failed to retrieve the profile')
    }
  }

  async update(user_id, newData) {
    try {
      const profile = await Profile.findOne({ where: { user_id } })
      if (!profile) {
        throw ApiError.notFound('Profile not found')
      }

      await profile.update(newData)
      return profile
    } catch (error) {
      throw ApiError.internal('Failed to update the profile')
    }
  }

  async deleteProfile(user_id) {
    try {
      const profile = await Profile.findOne({ where: { user_id } })
      if (!profile) {
        throw ApiError.notFound('Profile not found')
      }

      await profile.destroy()
      return 'Profile successfully deleted'
    } catch (error) {
      throw ApiError.internal('Failed to delete the profile')
    }
  }
}

module.exports = new ProfileService()
