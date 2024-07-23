const { LikedMessage, Conversation } = require('../db/models/entities')
const sequelize = require('../db/config')
const ApiError = require('../error/ApiError')
const {
  CONVERSATION_NOT_FOUND,
  CONVERSATION_NOT_EXIST,
} = require('../constants/errorMessages')
const { Op } = require('sequelize')

class LikedService {
  async getOne(id, user_id, conversation_id) {
    return LikedMessage.findOne({
      where: {
        user_id,
        conversation_id,
        id,
      },
    })
  }

  async create(
    user_id,
    conversation_id,
    message_id,
    interlocutor_name,
    messageCreatedAt,
    text
  ) {
    return await LikedMessage.create({
      user_id,
      conversation_id,
      message_id,
      interlocutor_name,
      messageCreatedAt,
      text,
    })
  }

  async getAll(user_id) {
    return await LikedMessage.findAll({
      where: {
        user_id,
        order: [['createdAt', 'ASC']],
      },
    })
  }

  async delete(id, user_id) {
    const message = await LikedMessage.findOne({
      where: {
        id,
        user_id,
      },
    })

    if (!message) {
      throw ApiError.notFound(CONVERSATION_NOT_FOUND)
    }

    return await LikedMessage.destroy({
      where: {
        id,
        user_id,
      },
    })
  }

  async deleteMultiple(messageIds, user_id) {
    const t = await sequelize.transaction()

    try {
      const messages = await LikedMessage.findAll({
        where: {
          id: {
            [Op.in]: messageIds,
          },
          user_id,
        },
        transaction: t,
      })

      if (messages.length !== messageIds.length) {
        throw ApiError.badRequest(CONVERSATION_NOT_EXIST)
      }

      const deleteCount = await Conversation.destroy({
        where: {
          id: {
            [Op.in]: messageIds,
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
}

module.exports = new LikedService()
