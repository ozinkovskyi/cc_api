const { OpenAIApi, Configuration } = require('openai')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class CheckService {
  async _getOpenAIResponse(messages = []) {
    const openai = new OpenAIApi(configuration)
    const response = await openai.createChatCompletion({
      model: process.env.OPENAI_MODEL,
      messages,
      temperature: 1,
    })

    return response.data.choices[0].message.content
  }

  async checkExistingOptions(name) {
    const params = [
      {
        role: 'system',
        content: `Check the name ${name}. If it corresponds to multiple famous or historical figures or popular fictional characters, return them in the format: [{ name: 'Name1', description: 'Description1' }, { name: 'Name2', description: 'Description2' }, ...]. If the name matches only one known figure or character, return it as []. If the name doesn't match any known figure or character, reply with '${this.error}'.
`,
      },
    ]
    return await this._getOpenAIResponse(params)
  }

  async checkName(name) {
    const params = [
      {
        role: 'system',
        content: `Check the name ${name}. If it corresponds to a famous or historical figure or a popular fictional character, return only the correctly spelled name. Do not include any other words or explanations. If the name doesn't match any known figure or character, reply with '${this.error}'.`,
      },
    ]
    return await this._getOpenAIResponse(params)
  }
}

module.exports = new CheckService()
