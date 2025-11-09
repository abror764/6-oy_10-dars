import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class Category extends Model {
  id!: number;
  name!: string;
}

Category.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false }
}, {
  sequelize,
  tableName: "categories",
  timestamps: true
});
