const ConversationService = require('../services/conversationService')
const { NAME_NOT_EXIST } = require('../constants/errorMessages')
const { CONVERSATION_DELETE } = require('../constants/successMessages')

class ConversationController {
  constructor(error = NAME_NOT_EXIST) {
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
      return res.status(201).json(conversation)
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
      return res.json({ message: CONVERSATION_DELETE })
    } catch (e) {
      next(e)
    }
  }

  async pinConversation(req, res, next) {
    try {
      const { id, prevId } = req.body
      const user_id = req.user.id

      if (prevId) {
        const prevPinnedConversation =
          await ConversationService._getConversationById(prevId, user_id)
        prevPinnedConversation.isPinned = false
        await prevPinnedConversation.save()
      }

      const conversation = await ConversationService._getConversationById(
        id,
        user_id
      )

      conversation.isPinned = true
      await conversation.save()

      const conversations = await ConversationService.getAllConversations(
        user_id
      )

      return res.status(200).json({
        pinnedConversation: conversation,
        list: conversations,
      })
    } catch (e) {
      next(e)
    }
  }

  async unpinConversation(req, res, next) {
    try {
      const { id } = req.body
      const user_id = req.user.id

      const conversation = await ConversationService._getConversationById(
        id,
        user_id
      )

      conversation.isPinned = false
      await conversation.save()

      const conversations = await ConversationService.getAllConversations(
        user_id
      )

      return res.status(200).json({
        list: conversations,
      })
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new ConversationController()
