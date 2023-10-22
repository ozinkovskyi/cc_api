'use strict'

/** @type {import("sequelize-cli").Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint('profiles', 'profiles_username_key')
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.addConstraint('profiles', {
      fields: ['username'],
      type: 'unique',
      name: 'profiles_username_key',
    })
  },
}
