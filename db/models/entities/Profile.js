const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const Profile = sequelize.define('profile', {
  user_id: { type: DataTypes.UUID, allowNull: false },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  avatar: { type: DataTypes.STRING },
})

module.exports = Profile
