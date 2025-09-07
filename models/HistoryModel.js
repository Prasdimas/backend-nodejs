import { Sequelize } from "sequelize";
import db from "../config/Database.js";
import Users from "./UserModel.js"; 

const { DataTypes } = Sequelize;

const History = db.define('history', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Users,
      key: 'id'
    },
    onDelete: 'CASCADE' 
  },
  text: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  result: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  freezeTableName: true
});

export default History;