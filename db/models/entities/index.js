const User = require('./User')
const Token = require('./Token')
const Profile = require('./Profile')
const Conversation = require('./Conversation')
const Message = require('./Message')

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

const models = {
  User,
  Token,
  Profile,
  Conversation,
  Message,
}

module.exports = models
