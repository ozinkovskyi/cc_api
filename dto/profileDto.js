class ProfileDto {
  username
  avatar
  bio

  constructor(model) {
    this.username = model.username
    this.avatar = model.avatar
    this.bio = model.bio
  }
}

module.exports = ProfileDto
