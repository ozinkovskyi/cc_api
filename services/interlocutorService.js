const { Configuration, OpenAIApi } = require('openai')
const { Message } = require('../models/models')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class InterlocutorService {
  async create(messages = []) {
    const openai = new OpenAIApi(configuration)
    const response = await openai.createChatCompletion({
      model: process.env.OPENAI_MODEL,
      messages,
    })

    return response.data.choices[0].message.content
  }

  async createAIResponse(user_id, conversation_id, content) {
    const params = [{ role: 'user', content }]

    const openAIresponse = await this.create(params)

    return await Message.create({
      user_id,
      conversation_id,
      role: 'assistant',
      text: openAIresponse,
    })
  }
}

module.exports = new InterlocutorService()
