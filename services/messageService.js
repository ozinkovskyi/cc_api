const { Message } = require('../models/models')
const OpenAIService = require('./openAIService')

class MessageService {
  async getOne(id, user_id, conversation_id) {
    return Message.findOne({
      where: {
        user_id,
        conversation_id,
        id,
      },
    })
  }

  async create(user_id, conversation_id, text) {
    const params = [{ role: 'user', content: text }]

    const openAIresponse = await OpenAIService.create(params)
    const userMessage = await Message.create({
      user_id,
      conversation_id,
      role: 'user',
      text,
    })

    const interlocutorMessage = await Message.create({
      user_id,
      conversation_id,
      role: 'assistant',
      text: openAIresponse,
    })

    return { userMessage, interlocutorMessage }
  }

  async getAll(user_id, conversation_id) {
    return await Message.findAll({
      where: {
        user_id,
        conversation_id,
      },
    })
  }

  async delete(id, user_id, conversation_id) {
    const conversation = await Message.findOne({
      where: {
        id,
        user_id,
        conversation_id,
      },
    })

    if (!conversation) {
      throw new Error(
        "bad request: conversation doesn't exist or you don't have permission to delete it"
      )
    }

    return await Message.destroy({
      where: {
        id,
        user_id,
        conversation_id,
      },
    })
  }
}

module.exports = new MessageService()
