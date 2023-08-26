const { Profile } = require('../db/models/entities')

class ProfileService {
  // create(post) {
  //   return Profile.create(post)
  // }
  //
  // getAll() {
  //   return Profile.find()
  // }
  //
  // getOne(id) {
  //   if (!id) {
  //     throw new Error('bad request: id doesnt exist')
  //   }
  //   return Profile.findById(id)
  // }
  //
  // update(post) {
  //   if (!post._id) {
  //     throw new Error('bad request: id doesnt exist')
  //   }
  //   return Profile.findByIdAndUpdate(post._id, post, { new: true })
  // }
  //
  // delete(id) {
  //   if (!id) {
  //     throw new Error('bad request: id doesnt exist')
  //   }
  //   return Profile.findByIdAndDelete(id)
  // }
}

module.exports = new ProfileService()
