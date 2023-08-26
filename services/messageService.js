const { Message, Conversation } = require('../db/models/entities')
const sequelize = require('../db/config')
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
    })
  }

  async delete(id, user_id, conversation_id) {
    const conversation = await Message.findOne({
      where: {
        id,
        user_id,
        conversation_id,
      },
    })

    if (!conversation) {
      throw new Error(
        "bad request: conversation doesn't exist or you don't have permission to delete it"
      )
    }

    return await Message.destroy({
      where: {
        id,
        user_id,
        conversation_id,
      },
    })
  }
}

module.exports = new MessageService()
