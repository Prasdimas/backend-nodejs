import { Sequelize } from "sequelize";
import db from "../config/Database.js";

const { DataTypes } = Sequelize;

const Users = db.define('users', {
  name: {
    type: DataTypes.STRING(30)
  },
  email: {
    type: DataTypes.STRING(30)
  },
  password: {
    type: DataTypes.STRING(100)
  },
  click: {
    type: DataTypes.STRING(10)
  },
  refresh_token: {
    type: DataTypes.TEXT
  },
  whatsapp: {
    type: DataTypes.TEXT
  },
  role: {
    type: DataTypes.INTEGER,
    defaultValue: 2 
  }
}, {
  freezeTableName: true
});

export default Users;
