const User = require('./User')
const Token = require('./Token')
const Profile = require('./Profile')
const Conversation = require('./Conversation')
const Message = require('./Message')
const Report = require('./Report')
const ReportArchive = require('./ReportArchive')
const ResetToken = require('./ResetToken')
const LikedMessage = require('./LikedMessage')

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

User.hasMany(LikedMessage, { foreignKey: 'user_id', as: 'likedMessages' })
LikedMessage.belongsTo(User, { foreignKey: 'user_id' })

LikedMessage.belongsTo(Message, {
  foreignKey: 'message_id',
  as: 'likedMessage',
})
Message.hasMany(LikedMessage, { foreignKey: 'message_id', as: 'likedMessages' })

Report.hasOne(ReportArchive, { foreignKey: 'report_id', as: 'report_archive' })
ReportArchive.belongsTo(Report, { foreignKey: 'report_id' })

User.hasMany(ResetToken, { foreignKey: 'user_id' })
ResetToken.belongsTo(User, { foreignKey: 'user_id' })

const models = {
  User,
  Token,
  Profile,
  Conversation,
  Message,
  Report,
  ReportArchive,
  ResetToken,
  LikedMessage,
}

module.exports = models
