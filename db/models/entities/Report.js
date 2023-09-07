const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const Report = sequelize.define(
  'report',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    reported_by: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    reporter_email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    reported_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: 'New',
    },
    severity: {
      type: DataTypes.STRING(50),
    },
    steps_to_reproduce: {
      type: DataTypes.TEXT,
    },
    expected_result: {
      type: DataTypes.TEXT,
    },
    actual_result: {
      type: DataTypes.TEXT,
    },
    comments: {
      type: DataTypes.TEXT,
    },
    last_updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: true,
    createdAt: 'reported_at',
    updatedAt: 'last_updated_at',
  }
)

module.exports = Report
