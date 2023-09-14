'use strict'

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('profiles', 'bio', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: null,
    })
    await queryInterface.changeColumn('profiles', 'avatar', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: null,
    })
    await queryInterface.changeColumn('profiles', 'username', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: null,
    })
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('profiles', 'bio')
    await queryInterface.changeColumn('profiles', 'avatar', {
      type: Sequelize.STRING,
      allowNull: false,
    })
    await queryInterface.changeColumn('profiles', 'username', {
      type: Sequelize.STRING,
      unique: true,
      allowNull: false,
    })
  },
}
