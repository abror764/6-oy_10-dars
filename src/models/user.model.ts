// src/models/user.model.ts
import { Model, DataTypes } from "sequelize";
import sequelize from "../config/db";

export class User extends Model {
  id!: number;
  username!: string;
  password!: string;
  createdAt!: Date;
  updatedAt!: Date;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
  },
  {
    sequelize,
    modelName: "user",
    tableName: "users",
    timestamps: true,
  }
);
