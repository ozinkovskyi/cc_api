const InterlocutorService = require('../services/interlocutorService')

class InterlocutorController {
  async generateAIResponse(req, res, next) {
    try {
      const { conversation_id, text } = req.body
      const user_id = req.user.id
      const openAIresponse = await InterlocutorService.createAIResponse(
        user_id,
        conversation_id,
        text
      )

      return res.json(openAIresponse)
    } catch (e) {
      next(e)
    }
  }
}

module.exports = new InterlocutorController()
