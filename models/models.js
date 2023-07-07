const sequelize = require('../db')
const { DataTypes } = require('sequelize')

const User = sequelize.define('user', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  email: { type: DataTypes.STRING, unique: true },
  password: { type: DataTypes.STRING },
  isActivated: { type: DataTypes.BOOLEAN, defaultValue: false },
  activationLink: { type: DataTypes.STRING },
  role: { type: DataTypes.STRING, defaultValue: 'user' },
})

const Token = sequelize.define('token', {
  user_id: { type: DataTypes.UUID, allowNull: false },
  refreshToken: { type: DataTypes.STRING(500), allowNull: false },
})

const Profile = sequelize.define('profile', {
  user_id: { type: DataTypes.UUID, allowNull: false },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  avatar: { type: DataTypes.STRING },
})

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

User.hasOne(Profile, { foreignKey: 'user_id', as: 'profile' })
User.hasOne(Token, { foreignKey: 'user_id', as: 'token' })
Profile.belongsTo(User, { foreignKey: 'user_id' })
Token.belongsTo(User, { foreignKey: 'user_id' })

User.hasMany(Conversation, { foreignKey: 'user_id', as: 'conversations' })
Conversation.belongsTo(User, { foreignKey: 'user_id' })

User.hasMany(Message, { foreignKey: 'user_id', as: 'messages' })
Message.belongsTo(User, { foreignKey: 'user_id' })

Conversation.hasMany(Message, { foreignKey: 'conversation_id', as: 'messages' })
Message.belongsTo(Conversation, { foreignKey: 'conversation_id' })

module.exports = {
  User,
  Profile,
  Conversation,
  Message,
  Token,
}
