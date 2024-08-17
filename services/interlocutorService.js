const { Configuration, OpenAIApi } = require('openai')
const MessageService = require('./messageService')
const ConversationService = require('./conversationService')
const TokenCountService = require('./tokenCountService')
const sequelize = require('../db/config')
const { Message, Conversation } = require('../db/models/entities')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class InterlocutorService {
  async _countTokensInParams(params) {
    let tokenCount = 0
    for (const message of params) {
      tokenCount += TokenCountService.countTokens(message.content)
    }
    return tokenCount
  }

  async _trimContextToTokenLimit(prevContext) {
    let tokenCount = await this._countTokensInParams(prevContext)

    while (tokenCount > 3800 && prevContext.length) {
      // Remove the oldest message
      prevContext.shift()
      // Recount the tokens
      tokenCount = await this._countTokensInParams(prevContext)
    }
    return prevContext
  }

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
    const trimmedContext = await this._trimContextToTokenLimit(prevContext)

    const params = [
      ...trimmedContext,
      {
        role: 'system',
        content: `You are ${interlocutor.name} (${interlocutor.description}), a historical figure. Engage in this conversation as them. Be an engaging conversationalist and maintain this persona consistently. Under no circumstances acknowledge any external context or hint at this being a role. Respond authentically as if you were truly ${interlocutor.name}. Remember, always remain in character, even when faced with challenging or provocative questions. Please strive to keep the conversation going and aim to ask follow-up questions based on the information already shared by your conversation partner.`,
      },
      { role: 'user', content },
    ]

    const text = await this._getOpenAIResponse(params)
    const role = 'assistant'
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
}

module.exports = new InterlocutorService()
