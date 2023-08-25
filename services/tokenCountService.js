const { load } = require('@dqbd/tiktoken/load')
const { Tiktoken } = require('@dqbd/tiktoken/lite')
const registry = require('@dqbd/tiktoken/registry.json')
const models = require('@dqbd/tiktoken/model_to_encoding.json')

class TokenCountService {
  constructor() {
    this.initTiktoken()
  }

  async initTiktoken() {
    const modelData = await load(registry[models[process.env.OPENAI_MODEL]])
    this.tiktokenEncoder = new Tiktoken(
      modelData.bpe_ranks,
      modelData.special_tokens,
      modelData.pat_str
    )
  }

  countTokens(text) {
    if (!this.tiktokenEncoder) {
      throw new Error('Tiktoken encoder not initialized!')
    }
    return this.tiktokenEncoder.encode(text).length
  }
}

module.exports = new TokenCountService()
