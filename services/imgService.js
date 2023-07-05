const fs = require('fs')
const axios = require('axios')
const { OpenAIApi, Configuration } = require('openai')

const configuration = new Configuration({
  organization: process.env.OPENAI_ORGANIZATION_ID,
  apiKey: process.env.OPENAI_API_KEY,
})

class ImgService {
  async _downloadImage(url, path) {
    const response = await axios.get(url, { responseType: 'stream' })
    response.data.pipe(fs.createWriteStream(path))
    return new Promise((resolve, reject) => {
      response.data.on('end', resolve)
      response.data.on('error', reject)
    })
  }
  async _getOpenAIImg(name) {
    try {
      const openai = new OpenAIApi(configuration)
      const response = await openai.createImage({
        prompt: `${name}`,
        n: 1,
        size: '256x256',
      })
      return response.data.data[0].url
    } catch (error) {
      if (error.response) {
        console.log(error.response.status)
        console.log(error.response.data)
      } else {
        console.log(error.message)
      }
    }
  }

  async downloadAndSaveImage(name) {
    const imgPath = '/path/to/save/image.jpg' // Укажите путь для сохранения изображения на сервере

    try {
      const url = await this._getOpenAIImg(name)
      return await this._downloadImage(url, imgPath)
    } catch (error) {
      console.error('Error downloading and saving image:', error)
      throw new Error('Failed to download and save image')
    }
  }
}

module.exports = new ImgService()
