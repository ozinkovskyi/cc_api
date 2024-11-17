const { literal, Op } = require('sequelize')
const sequelize = require('../db/config')
const { Conversation } = require('../db/models/entities')
const ApiError = require('../error/ApiError')
const CheckService = require('./checkService')
const {
  NAME_NOT_EXIST,
  VIOLATED_ERROR,
  CONVERSATION_EXIST,
  CONVERSATION_NOT_EXIST,
  CONVERSATION_NOT_FOUND,
} = require('../constants/errorMessages')

class ConversationService {
  constructor(error = NAME_NOT_EXIST) {
    this.error = error
  }

  async getOptionsForName(name, description, userLanguage) {
    const checkedOptions = await CheckService.checkExistingOptions(
      name,
      description,
      userLanguage
    )
    if (checkedOptions === this.error) {
      throw ApiError.badRequest(this.error)
    }

    if (checkedOptions === VIOLATED_ERROR) {
      throw ApiError.violatedContent(VIOLATED_ERROR)
    }
    return checkedOptions
  }

  async getPreferenceOptions(preference, userLanguage) {
    const checkedOptions = await CheckService.checkPreferenceOptions(
      preference,
      userLanguage
    )
    if (checkedOptions === this.error) {
      throw ApiError.badRequest(this.error)
    }
    return checkedOptions
  }

  async create(user_id, interlocutor) {
    const { id, name } = interlocutor

    const existingConversation = await Conversation.findOne({
      where: {
        user_id,
        'interlocutor.name': name,
        'interlocutor.id': id,
      },
    })

    if (existingConversation) {
      throw ApiError.badRequest(CONVERSATION_EXIST)
    }

    return await Conversation.create({
      user_id,
      interlocutor: {
        ...interlocutor,
        img: '',
      },
    })
  }

  async getAllConversations(user_id) {
    return await Conversation.findAll({
      where: {
        user_id,
      },
      order: [
        ['isPinned', 'DESC'],
        [
          literal(
            `CASE WHEN "conversation"."latestMessage"->>'createdAt' IS NULL OR "conversation"."latestMessage"->>'createdAt' = '' THEN 1 ELSE 0 END`
          ),
          'ASC',
        ],
        [literal(`"conversation"."latestMessage"->>'createdAt'`), 'DESC'],
      ],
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
      throw ApiError.badRequest(CONVERSATION_NOT_EXIST)
    }

    return await Conversation.destroy({
      where: {
        id,
        user_id,
      },
    })
  }

  async deleteMultiple(conversationIds, user_id) {
    const t = await sequelize.transaction()

    try {
      const conversations = await Conversation.findAll({
        where: {
          id: {
            [Op.in]: conversationIds,
          },
          user_id,
        },
        transaction: t,
      })

      if (conversations.length !== conversationIds.length) {
        throw ApiError.badRequest(CONVERSATION_NOT_EXIST)
      }

      const deleteCount = await Conversation.destroy({
        where: {
          id: {
            [Op.in]: conversationIds,
          },
          user_id,
        },
        transaction: t,
      })

      await t.commit()

      return deleteCount
    } catch (error) {
      await t.rollback()
      throw error
    }
  }

  async _getInterlocutor(id) {
    const conversation = await Conversation.findOne({
      where: {
        id,
      },
    })

    if (!conversation) {
      throw ApiError.notFound(CONVERSATION_NOT_FOUND)
    }

    return conversation.interlocutor
  }

  async _getConversationById(id, user_id, transaction = null) {
    const conversation = await Conversation.findOne({
      where: {
        id,
        user_id,
      },
      transaction,
    })

    if (!conversation) {
      throw ApiError.notFound(CONVERSATION_NOT_FOUND)
    }
    return conversation
  }
}

module.exports = new ConversationService()
