const { Conversation } = require('../models/models')
const ApiError = require('../error/ApiError')

class ConversationService {
  async create(id, user_id, interlocutor) {
    const existingConversation = await Conversation.findOne({
      where: { id },
    })
    if (existingConversation) {
      throw ApiError.badRequest(`Conversation already exists`)
    }
    const conversation = await Conversation.create({
      user_id,
      interlocutor,
    })

    return conversation
  }

  async getAllConversations() {
    return await Conversation.findAll()
  }

  async getOne(id) {
    if (!id) {
      throw new Error('bad request: id doesnt exist')
    }
    return await Conversation.findByPk(id)
  }

  async delete(id) {
    if (!id) {
      throw new Error('bad request: id doesnt exist')
    }
    return await Conversation.destroy({
      where: {
        id,
      },
    })
  }
}

module.exports = new ConversationService()
