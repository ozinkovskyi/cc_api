const ConversationService = require('../services/conversationService')
const { error } = require('winston')

class ConversationController {
  constructor(error = 'Name does not exist.') {
    this.error = error
  }
  async getOptions(req, res, next) {
    try {
      const { name, description = '' } = req.query
      const optionsString = await ConversationService.getOptionsForName(
        name,
        description
      )
      const parsedOptions = JSON.parse(optionsString)
      return res.json(parsedOptions)
    } catch (e) {
      next(e)
    }
  }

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
