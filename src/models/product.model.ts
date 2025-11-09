// src/models/product.model.ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/db";
import { Category } from "./category.model";
import { Like } from "./like.model";

export class Product extends Model {
    public id!: number;
    public name!: string;
    public price!: number;
    public stock!: number;        
    public categoryId!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        stock: {                  
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        categoryId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: "products",
        sequelize,
    }
);

Product.belongsTo(Category, { foreignKey: "categoryId" });
Product.hasMany(Like, { foreignKey: "productId" });
