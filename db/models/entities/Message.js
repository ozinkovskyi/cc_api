const sequelize = require('../../config')
const { DataTypes } = require('sequelize')
const User = require('./User')
const Conversation = require('./conversation')

const Message = sequelize.define('message', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: { type: DataTypes.UUID, allowNull: false },
  conversation_id: { type: DataTypes.UUID, allowNull: false },
  role: { type: DataTypes.STRING, allowNull: false },
  text: { type: DataTypes.TEXT },
})

module.exports = Message
