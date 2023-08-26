const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const Token = sequelize.define('token', {
  user_id: { type: DataTypes.UUID, allowNull: false },
  refreshToken: { type: DataTypes.STRING(500), allowNull: false },
})

module.exports = Token
