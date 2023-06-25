const ConversationService = require('../services/ConversationService')

class ConversationController {
  async create(req, res, next) {
    try {
      const { interlocutor } = req.body
      const user_id = req.user.id

      const conversation = await ConversationService.create(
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
      const { id: user_id } = req.user
      const conversations = await ConversationService.getAllConversations(
        user_id
      )
      return res.json(conversations)
    } catch (e) {
      next(e)
    }
  }

  async delete(req, res, next) {
    try {
      const { id: user_id } = req.user
      const { id } = req.body
      await ConversationService.delete(id, user_id)
      return res.json({ message: 'Conversation deleted successfully' })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ConversationController()
