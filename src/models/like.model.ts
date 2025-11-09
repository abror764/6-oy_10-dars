import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";
import { User } from "./user.model";
import { Product } from "./product.model";

export class Like extends Model {
    id!: number;
    userId!: number;
    productId!: number;
}

Like.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false }
}, {
    sequelize,
    tableName: "likes",
    timestamps: true
});

Like.belongsTo(User, { foreignKey: "userId" });
Like.belongsTo(Product, { foreignKey: "productId" });
User.hasMany(Like, { foreignKey: "userId" });
Product.hasMany(Like, { foreignKey: "productId" });
