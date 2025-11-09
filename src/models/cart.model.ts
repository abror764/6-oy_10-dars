import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class Cart extends Model {
    id!: number;
    userId!: number;
    productId!: number;
    quantity!: number;
}

Cart.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, {
    sequelize,
    tableName: "carts",
    timestamps: true
});

export interface CartItem {
    id: number;
    userId: number;
    productId: number;
    quantity: number;
}
