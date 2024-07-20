const { Message, Conversation } = require('../db/models/entities')
const sequelize = require('../db/config')
const ApiError = require('../error/ApiError')
const { CONVERSATION_NOT_FOUND } = require('../constants/errorMessages')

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

  async create(user_id, conversation_id, text, role) {
    let createdMessage = null

    await sequelize.transaction(async (transaction) => {
      createdMessage = await Message.create(
        {
          user_id,
          conversation_id,
          role,
          text,
        },
        { transaction }
      )

      await Conversation.update(
        {
          latestMessage: createdMessage.dataValues,
        },
        {
          where: {
            id: conversation_id,
          },
          transaction,
        }
      )
    })

    return createdMessage
  }

  async getAll(user_id, conversation_id) {
    return await Message.findAll({
      where: {
        user_id,
        conversation_id,
      },
      order: [['createdAt', 'ASC']],
    })
  }

  async delete(id, user_id, conversation_id) {
    const message = await Message.findOne({
      where: {
        id,
        user_id,
        conversation_id,
      },
    })

    if (!message) {
      throw ApiError.notFound(CONVERSATION_NOT_FOUND)
    }

    await sequelize.transaction(async (transaction) => {
      await Message.destroy({
        where: {
          id,
          user_id,
          conversation_id,
        },
        transaction,
      })

      const latestMessage = await Message.findOne({
        where: {
          conversation_id,
        },
        order: [['createdAt', 'DESC']],
        transaction,
      })

      await Conversation.update(
        {
          latestMessage: latestMessage ? latestMessage.dataValues : '',
        },
        {
          where: {
            id: conversation_id,
          },
          transaction,
        }
      )
    })
  }
}

module.exports = new MessageService()
