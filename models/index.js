import Users from './UserModel.js';
import History from './HistoryModel.js';

function setupAssociations() {
  Users.hasMany(History, {
    foreignKey: 'user_id',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  });
  History.belongsTo(Users, {
    foreignKey: 'user_id',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  });
}

setupAssociations();

export {
  Users,
  History,
  setupAssociations 
};
