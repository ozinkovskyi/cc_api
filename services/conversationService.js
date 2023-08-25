const { Conversation } = require('../models/models')
const ApiError = require('../error/ApiError')
const ImgService = require('./imgService')
const CheckService = require('./checkService')
class ConversationService {
  constructor(error = 'Name does not exist') {
    this.error = error
  }
  async create(user_id, name) {
    const checkedName = await CheckService.checkName(name)

    if (checkedName === this.error) {
      throw ApiError.badRequest(this.error)
    }

    const existingConversation = await Conversation.findOne({
      where: {
        user_id,
        'interlocutor.name': checkedName,
      },
    })

    if (existingConversation) {
      throw ApiError.badRequest('Conversation already exists')
    }

    const checkedOptions = await CheckService.checkExistingOptions(name)
    console.log(checkedOptions, 'checkedOptions<<<<<<<<<')
    // const img = await ImgService.downloadAndSaveImage(name)
    //TODO:: temporary mock
    const img =
      'https://hips.hearstapps.com/hmg-prod/images/louis.jpg?resize=1200:*'
    return await Conversation.create({
      user_id,
      interlocutor: {
        name: checkedName,
        img,
      },
    })
  }

  async getAllConversations(user_id) {
    return await Conversation.findAll({
      where: {
        user_id,
      },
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
      throw new Error(
        "bad request: conversation doesn't exist or you don't have permission to delete it"
      )
    }

    return await Conversation.destroy({
      where: {
        id,
        user_id,
      },
    })
  }

  async _getInterlocutor(id) {
    const conversation = await Conversation.findOne({
      where: {
        id,
      },
    })

    if (!conversation) {
      throw ApiError.notFound('Conversation not found')
    }

    return conversation.interlocutor
  }
}

module.exports = new ConversationService()
