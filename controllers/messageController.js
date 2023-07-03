const MessageService = require('../services/messageService')
const OpenAIService = require('../services/openAIService')

class MessageController {
  async create(req, res, next) {
    try {
      const { conversation_id, text } = req.body
      const user_id = req.user.id

      const response = await MessageService.create(
        user_id,
        conversation_id,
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
      const { conversation_id } = req.query
      const messages = await MessageService.getAll(user_id, conversation_id)
      return res.json(messages)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { id: user_id } = req.user
      const { id, conversation_id } = req.body
      await MessageService.delete(id, user_id, conversation_id)
      return res.json({ message: 'Message deleted successfully' })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new MessageController()
