'use strict';

/** @type {import('sequelize-cli').Migration} */
  module.exports = {
    up: async (queryInterface, Sequelize) => {
      await queryInterface.addColumn('profiles', 'preference', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      });
    },

    down: async (queryInterface, Sequelize) => {
      await queryInterface.removeColumn('profiles', 'preference');
    },
  };

