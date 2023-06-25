const ConversationService = require('../services/ConversationService')

class ConversationController {
  async create(req, res, next) {
    try {
      const { id, user_id, interlocutor } = req.body
      const conversation = await ConversationService.create(
        id,
        user_id,
        interlocutor
      )
      return res.json(conversation)
    } catch (e) {
      next(e)
    }
  }

  async getAll(req, res, next) {
    try {
      const conversations = await ConversationService.getAllConversations()
      return res.json(conversations)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params
      await ConversationService.delete(id)
      return res.json({ message: 'Conversation deleted successfully' })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ConversationController()
