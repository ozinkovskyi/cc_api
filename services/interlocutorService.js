const { Configuration, OpenAIApi } = require('openai')
const { Message } = require('../models/models')
const MessageService = require('./messageService')
const ConversationService = require('./conversationService')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class InterlocutorService {
  async _getOpenAIResponse(messages = []) {
    const openai = new OpenAIApi(configuration)
    const response = await openai.createChatCompletion({
      model: process.env.OPENAI_MODEL,
      messages,
      temperature: 1,
    })

    return response.data.choices[0].message.content
  }

  async _getPreviousContext(user_id, conversation_id) {
    const prevMessages = await MessageService.getAll(user_id, conversation_id)
    return prevMessages.map(({ role, text }) => ({
      role,
      content: text,
    }))
  }

  async createAIResponse(user_id, conversation_id, content) {
    const prevContext =
      (await this._getPreviousContext(user_id, conversation_id)) || []
    const interlocutor = await ConversationService._getInterlocutor(
      conversation_id
    )
    const params = [
      ...prevContext,
      {
        role: 'system',
        content: `let's play a game, imagine that you are ${interlocutor} - a historical figure,
  we will have a friendly conversation and you will answer on his behalf.`,
      },
      { role: 'user', content },
    ]

    const openAIresponse = await this._getOpenAIResponse(params)
    return await Message.create({
      user_id,
      conversation_id,
      role: 'assistant',
      text: openAIresponse,
    })
  }
}

module.exports = new InterlocutorService()
