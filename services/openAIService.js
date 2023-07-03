const { Configuration, OpenAIApi } = require('openai')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class OpenAIService {
  async create(messages = []) {
    const openai = new OpenAIApi(configuration)
    const response = await openai.createChatCompletion({
      model: process.env.OPENAI_MODEL,
      messages,
    })

    return response.data.choices[0].message.content
  }
}

module.exports = new OpenAIService()
