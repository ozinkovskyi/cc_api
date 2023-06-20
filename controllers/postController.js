const PostService = require('../services/postService')

class PostController {
  async create(req, res) {
    try {
      const post = await PostService.create(req.body)
      return res.json(post)
    } catch (e) {
      res.status(500).json(e.message)
    }
  }

  async getAll(req, res) {
    try {
      const post = await PostService.getAll()
      return res.json(post)
    } catch (e) {
      res.status(500).json(e.message)
    }
  }

  async getOne(req, res) {
    try {
      const post = await PostService.getOne(req.params.id)
      return res.json(post)
    } catch (e) {
      res.status(500).json(e.message)
    }
  }

  async update(req, res) {
    try {
      const updatedPost = await PostService.update(req.body)
      return res.json(updatedPost)
    } catch (e) {
      res.status(500).json(e.message)
    }
  }

  async delete(req, res) {
    try {
      const deletedPost = await PostService.delete(req.params.id)
      return res.json(deletedPost)
    } catch (e) {
      res.status(500).json(e.message)
    }
  }
}

module.exports = new PostController()
