const sequelize = require('../db')
const { DataTypes } = require('sequelize')

const User = sequelize.define('user', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  email: { type: DataTypes.STRING, unique: true },
  password: { type: DataTypes.STRING },
  isActivated: { type: DataTypes.BOOLEAN, defaultValue: false },
  activationLink: { type: DataTypes.STRING },
  role: { type: DataTypes.STRING, defaultValue: 'USER' },
})

const Token = sequelize.define('token', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'user',
      key: 'id',
    },
  },
  refreshToken: { type: DataTypes.STRING, allowNull: false },
})

const Profile = sequelize.define('profile', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'user',
      key: 'id',
    },
  },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  avatar: { type: DataTypes.STRING },
})

const Conversation = sequelize.define('conversation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  interlocutor: { type: DataTypes.STRING, allowNull: false },
})

const Message = sequelize.define('message', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  conversation_id: { type: DataTypes.INTEGER, allowNull: false },
  text: { type: DataTypes.STRING },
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
