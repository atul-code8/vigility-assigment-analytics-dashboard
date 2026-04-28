'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('feature_clicks', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      feature_name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      timestamp: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });

    await queryInterface.addIndex('feature_clicks', ['user_id'], { name: 'idx_feature_clicks_user' });
    await queryInterface.addIndex('feature_clicks', ['feature_name'], { name: 'idx_feature_clicks_feature' });
    await queryInterface.addIndex('feature_clicks', ['timestamp'], { name: 'idx_feature_clicks_timestamp' });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('feature_clicks');
  }
};
