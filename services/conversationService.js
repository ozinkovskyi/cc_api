const { Conversation } = require('../models/models')
const ApiError = require('../error/ApiError')

class ConversationService {
  async create(user_id, interlocutor) {
    const existingConversation = await Conversation.findOne({
      where: {
        user_id,
        interlocutor,
      },
    })
    if (existingConversation) {
      throw ApiError.badRequest(`Conversation already exists`)
    }
    return await Conversation.create({
      user_id,
      interlocutor,
    })
  }

  async getAllConversations(user_id) {
    return await Conversation.findAll({
      where: {
        user_id,
      },
    })
  }

  async delete(id, user_id) {
    const conversation = await Conversation.findOne({
      where: {
        id,
        user_id,
      },
    })

    if (!conversation) {
      throw new Error(
        "bad request: conversation doesn't exist or you don't have permission to delete it"
      )
    }

    return await Conversation.destroy({
      where: {
        id,
        user_id,
      },
    })
  }
}

module.exports = new ConversationService()
