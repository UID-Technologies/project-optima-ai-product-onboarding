const { DataTypes, Model } = require('sequelize');
const base = require('./base-fields');
class Client extends Model {}
module.exports = sequelize => { Client.init({ ...base, code: { type: DataTypes.STRING(50), allowNull: false }, name: { type: DataTypes.STRING(200), allowNull: false }, status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'active' }, metadata: { type: DataTypes.JSONB, allowNull: false, defaultValue: {} } }, { sequelize, modelName: 'Client', tableName: 'clients', indexes: [{ unique: true, fields: ['tenant_id', 'code'] }] }); return Client; };
