const { Profile } = require('../db/models/entities')
const ApiError = require('../error/ApiError')
const ProfileDto = require('../dto/profileDto')
const { PROFILE_NOT_FOUND } = require('../constants/errorMessages')
const { PROFILE_DELETE } = require('../constants/successMessages')

class ProfileService {
  /**
   * Create a new profile.
   * @returns {Promise<Object>} The created profile.
   * @param data
   */
  async create(data) {
    try {
      return await Profile.create(data)
    } catch (error) {
      console.error('Error during profile creation:', error)
      throw ApiError.internal(`Failed to create a profile: ${error}`)
    }
  }

  /**
   * Find a profile by user ID.
   * @param {string} user_id - The user's ID.
   * @returns {Promise<Object|null>} The profile DTO or null if not found.
   */
  async findByUserId(user_id) {
    try {
      const profile = await Profile.findOne({ where: { user_id } })

      if (profile) {
        return new ProfileDto(profile)
      }
      return profile
    } catch (error) {
      console.error('Error during finding profile by user ID:', error)
      throw ApiError.internal('Failed to retrieve the profile by user ID')
    }
  }

  /**
   * Update a profile by user ID.
   * @param {string} user_id - The user's ID.
   * @param {Object} data - The data to update.
   * @returns {Promise<Object>} The updated profile DTO.
   */
  async update(user_id, data) {
    try {
      const profile = await Profile.findOne({ where: { user_id } })
      if (!profile) {
        throw ApiError.notFound(PROFILE_NOT_FOUND)
      }

      await profile.update(data)
      return new ProfileDto(profile)
    } catch (error) {
      console.error('Error during profile update:', error)
      throw ApiError.internal('Failed to update the profile')
    }
  }

  /**
   * Delete a profile by user ID.
   * @param {string} user_id - The user's ID.
   * @returns {Promise<string>} Success message.
   */
  async deleteProfile(user_id) {
    try {
      const profile = await Profile.findOne({ where: { user_id } })

      if (!profile) {
        throw ApiError.notFound(PROFILE_NOT_FOUND)
      }

      await profile.destroy()
      return PROFILE_DELETE
    } catch (error) {
      console.error('Error during profile deletion:', error)
      throw ApiError.internal('Failed to delete the profile')
    }
  }
}

module.exports = new ProfileService()
