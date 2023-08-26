const sequelize = require('../../config')
const { DataTypes } = require('sequelize')
const User = require('./User')

const Conversation = sequelize.define('conversation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: { type: DataTypes.UUID, allowNull: false },
  interlocutor: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: {},
    get() {
      const interlocutor = this.getDataValue('interlocutor')
      return interlocutor ? interlocutor : { name: null, img: null }
    },
    set(value) {
      this.setDataValue('interlocutor', value)
    },
  },
  latestMessage: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: { text: '', createdAt: '' },
    get() {
      const message = this.getDataValue('latestMessage')
      if (message) {
        const { user_id, conversation_id, ...messageWithoutIds } = message
        return messageWithoutIds
      }
      return null
    },
    set(value) {
      const { user_id, conversation_id, ...messageWithoutIds } = value
      this.setDataValue('latestMessage', messageWithoutIds)
    },
  },
})

module.exports = Conversation
