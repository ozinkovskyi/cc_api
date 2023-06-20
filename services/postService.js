const Post = require('../models/post')

class PostService {
  create(post) {
    return Post.create(post)
  }

  getAll() {
    return Post.find()
  }

  getOne(id) {
    if (!id) {
      throw new Error('bad request: id doesnt exist')
    }
    return Post.findById(id)
  }

  update(post) {
    if (!post._id) {
      throw new Error('bad request: id doesnt exist')
    }
    return Post.findByIdAndUpdate(post._id, post, { new: true })
  }

  delete(id) {
    if (!id) {
      throw new Error('bad request: id doesnt exist')
    }
    return Post.findByIdAndDelete(id)
  }
}

module.exports = new PostService()
