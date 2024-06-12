const ConversationService = require('../services/conversationService')
const { NAME_NOT_EXIST } = require('../constants/errorMessages')
const {
  CONVERSATION_DELETE,
  CONVERSATIONS_DELETE,
} = require('../constants/successMessages')
const sequelize = require('../db/config')
const ProfileService = require('../services/profileService')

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

  async getPreferenceOptions(req, res, next) {
    try {
      const { preference } = req.query
      const user_id = req.user.id

      await ProfileService.update(user_id, { preference })
      const optionsString = await ConversationService.getPreferenceOptions(
        preference
      )
      const parsedOptions = JSON.parse(optionsString)
      const formattedOptions = parsedOptions.preference
        .map((pref) => pref.options)
        .reduce((acc, val) => acc.concat(val), [])
      console.log(parsedOptions, '<<<parsedOptions')
      console.log(formattedOptions, '<<<formattedOptions')
      return res.json(formattedOptions)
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

  async deleteMultiple(req, res, next) {
    try {
      const { id: user_id } = req.user
      const { conversationIds } = req.body
      await ConversationService.deleteMultiple(conversationIds, user_id)
      return res.json({ message: CONVERSATIONS_DELETE })
    } catch (e) {
      next(e)
    }
  }

  async pinConversation(req, res, next) {
    const t = await sequelize.transaction()
    try {
      const { id, prevId } = req.body
      const user_id = req.user.id

      if (prevId) {
        const prevPinnedConversation =
          await ConversationService._getConversationById(prevId, user_id, t)
        prevPinnedConversation.isPinned = false
        await prevPinnedConversation.save({ transaction: t })
      }

      const conversation = await ConversationService._getConversationById(
        id,
        user_id,
        t
      )
      conversation.isPinned = true
      await conversation.save({ transaction: t })

      await t.commit()

      const conversations = await ConversationService.getAllConversations(
        user_id
      )
      return res.status(200).json({
        pinnedConversation: conversation,
        list: conversations,
      })
    } catch (error) {
      await t.rollback()
      next(error)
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
