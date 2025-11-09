import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";
import { User } from "./user.model";

export class Order extends Model {
    id!: number;
    userId!: number;
    cartItems!: object[];
    totalPrice!: number;
    status!: string;
    paymentInfo!: object;
}

Order.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    cartItems: { type: DataTypes.JSONB, allowNull: false },
    totalPrice: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: "pending" },
    paymentInfo: { type: DataTypes.JSONB, allowNull: false }
}, {
    sequelize,
    tableName: "orders",
    timestamps: true
});

Order.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Order, { foreignKey: "userId" });
