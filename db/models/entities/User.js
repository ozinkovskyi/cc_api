const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const User = sequelize.define('user', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  email: { type: DataTypes.STRING, unique: true, allowNull: true },
  password: { type: DataTypes.STRING, allowNull: true },
  hint: { type: DataTypes.STRING, allowNull: true },
  isActivated: { type: DataTypes.BOOLEAN, defaultValue: false },
  activationLink: { type: DataTypes.STRING },
  role: { type: DataTypes.STRING, defaultValue: 'user' },
  appleUserId: { type: DataTypes.STRING, unique: true, allowNull: true },
})

module.exports = User
