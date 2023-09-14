const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const Profile = sequelize.define('profile', {
  user_id: { type: DataTypes.UUID, allowNull: false },
  username: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null,
  },
  avatar: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null,
  },
  bio: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
})

module.exports = Profile
