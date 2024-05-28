const LikedService = require('../services/likedService')
const {
  LIKED_MESSAGE_DELETE,
  CONVERSATIONS_DELETE,
} = require('../constants/successMessages')

class LikedController {
  async create(req, res, next) {
    try {
      const {
        conversation_id,
        message_id,
        interlocutor_name,
        messageCreatedAt,
        text,
      } = req.body
      const user_id = req.user.id
      const response = await LikedService.create(
        user_id,
        conversation_id,
        message_id,
        interlocutor_name,
        messageCreatedAt,
        text
      )
      return res.json(response)
    } catch (e) {
      next(e)
    }
  }

  async get(req, res, next) {
    try {
      const { id: user_id } = req.user
      console.log(req.user, 'req.user<<<')
      const likedMessages = await LikedService.getAll(user_id)
      return res.json(likedMessages)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { id: user_id } = req.user
      const { messageId } = req.body
      await LikedService.delete(messageId, user_id)
      return res.json({
        messageId,
        message: LIKED_MESSAGE_DELETE,
      })
    } catch (e) {
      next(e)
    }
  }

  async deleteMultiple(req, res, next) {
    try {
      const { id: user_id } = req.user
      const { messageIds } = req.body
      console.log(messageIds,'messageIds____deleteMultiple_______')
      await LikedService.deleteMultiple(messageIds, user_id)
      return res.json({ message: CONVERSATIONS_DELETE })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new LikedController()
