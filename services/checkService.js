const { OpenAIApi, Configuration } = require('openai')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class CheckService {
  constructor(error = 'Name does not exist') {
    this.error = error
  }
  async _getOpenAIResponse(messages = []) {
    const openai = new OpenAIApi(configuration)
    const response = await openai.createChatCompletion({
      model: process.env.OPENAI_MODEL,
      messages,
      temperature: 0,
    })

    return response.data.choices[0].message.content
  }

  async checkExistingOptions(name) {
    const format =
      '[{ "name": "Name", "description": "shortDescriptionInFewWords1", "id": "uniqueId1" }, { "name": "Name", "description": "shortDescriptionInFewWords2", "id": "uniqueId1" }, ...]'

    const params = [
      {
        role: 'system',
        content: `Provide information about "${name}". If the name corresponds to multiple famous or multiple historical figures or multiple popular fictional characters, return the data strictly as a JSON object in the format: ${format}. If the name doesn't match any known figure or character, reply with '${this.error}'.`,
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
