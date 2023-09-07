'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Retrieve all rows from 'conversations' table
      const conversations = await queryInterface.sequelize.query(
        'SELECT * FROM "conversations"',
        {
          type: queryInterface.sequelize.QueryTypes.SELECT,
          transaction,
        }
      )

      // Update each 'interlocutor' field to have the new structure
      for (const conversation of conversations) {
        const updatedInterlocutor = {
          id: null,
          description: null,
          ...conversation.interlocutor,
        }

        await queryInterface.sequelize.query(
          `UPDATE "conversations" SET "interlocutor" = :interlocutor WHERE "id" = :id`,
          {
            replacements: {
              interlocutor: JSON.stringify(updatedInterlocutor),
              id: conversation.id,
            },
            transaction,
          }
        )
      }
    })
  },

  down: async (queryInterface, Sequelize) => {
    // Rollback logic: Remove the added 'id' and 'description' fields from 'interlocutor'
    await queryInterface.sequelize.transaction(async (transaction) => {
      const conversations = await queryInterface.sequelize.query(
        'SELECT * FROM "conversations"',
        {
          type: queryInterface.sequelize.QueryTypes.SELECT,
          transaction,
        }
      )

      for (const conversation of conversations) {
        const { id, description, ...remainingInterlocutor } =
          conversation.interlocutor

        await queryInterface.sequelize.query(
          `UPDATE "conversations" SET "interlocutor" = :interlocutor WHERE "id" = :id`,
          {
            replacements: {
              interlocutor: JSON.stringify(remainingInterlocutor),
              id: conversation.id,
            },
            transaction,
          }
        )
      }
    })
  },
}
