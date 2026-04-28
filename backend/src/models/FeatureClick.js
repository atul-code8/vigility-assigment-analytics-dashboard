const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const FeatureClick = sequelize.define('FeatureClick', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  feature_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'feature_clicks',
  underscored: true,
  timestamps: true,
  indexes: [
    { name: 'idx_feature_clicks_user', fields: ['user_id'] },
    { name: 'idx_feature_clicks_feature', fields: ['feature_name'] },
    { name: 'idx_feature_clicks_timestamp', fields: ['timestamp'] }
  ]
});

// Relationships
User.hasMany(FeatureClick, { foreignKey: 'user_id' });
FeatureClick.belongsTo(User, { foreignKey: 'user_id' });

module.exports = FeatureClick;
