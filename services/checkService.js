const { NAME_NOT_EXIST, VIOLATED_ERROR } = require('../constants/errorMessages')
const OpenAI = require('openai')

const openai = new OpenAI({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class CheckService {
  constructor(error = NAME_NOT_EXIST) {
    this.error = error
  }

  async _getOpenAIResponse(messages = []) {
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages,
      temperature: 0,
    })

    return response.choices[0].message.content
  }

  async checkExistingOptions(name, description, userLanguage = 'English') {
    const format =
      '[{ "name": "Name", "description": "shortDescriptionInFewWords1", "id": "uniqueId1" }, { "name": "Name", "description": "shortDescriptionInFewWords2", "id": "uniqueId1" }, ...]'

    const params = [
      {
        role: 'system',
        content: `Provide information about "${name}" (${description}).If the name corresponds to multiple famous or multiple historical figures or multiple popular fictional characters, return the data strictly as a JSON object in the format: ${format}. Please, always use English for "name" and ${userLanguage} for the "description". If the name doesn't match any known figure or character, reply with '${this.error}'.always return according to the format if there are no errors`,
      },
      {
        role: 'system',
        content: `It must comply with Apple's requirement 1.1 - Safety - Objectionable Content. Avoid individuals known for crimes like murder or sexual violence real or fictional. If a name matches such a category, reply:'${VIOLATED_ERROR}'`,
      },
    ]
    return await this._getOpenAIResponse(params)
  }

  async checkPreferenceOptions(preference, userLanguage = 'English') {
    const format = `[
        {
          "interest": "interest name",
          "options": [
            {
              "name": "name1",
              "id": "unique_id1",
              "description": "description1"
            },
            {
              "name": "name2",
              "id": "unique_id2",
              "description": "description2"
            },
            {
              "name": "name3",
              "id": "unique_id3",
              "description": "description3"
            }
          ]
        },
        ...
      ]`

    const params = [
      {
        role: 'system',
        content: `Provide three different options for each of the interests: ${preference.join(
          ', '
        )}. Always use English for "name" and ${userLanguage} for description. If the name corresponds to multiple famous or multiple historical figures or multiple popular fictional characters, 
        return the data strictly as a JSON object in the format: ${format}.
         If the name doesn't match any known figure or character, reply with '${
           this.error
         }'.always return according to the format if there are no errors`,
      },
    ]
    return await this._getOpenAIResponse(params)
  }
}

module.exports = new CheckService()
