const sequelize = require('../../config')
const { DataTypes } = require('sequelize')

const ReportArchive = sequelize.define(
  'reportArchive',
  {
    report_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'reports',
        key: 'id',
      },
      comment: 'Foreign key to the report table',
    },
    archiveDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      comment: 'Date when the report was archived',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Notes or comments about the archiving',
    },
  },
  {
    timestamps: true,
    paranoid: false,
    comment: 'Archived reports table',
    tableName: 'report_archives',
  }
)

module.exports = ReportArchive
