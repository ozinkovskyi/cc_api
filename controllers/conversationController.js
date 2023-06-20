const { Conversation } = require('../models/models')

class ConversationController {
  async create(req, res) {
    const { id, user_id } = req.body
    const conversation = await Conversation.create({ id, user_id })
    return res.json(conversation)
  }

  get(req, res) {}

  delete(req, res) {}
}

module.exports = new ConversationController()
