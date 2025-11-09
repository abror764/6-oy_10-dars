// src/controllers/order.controller.ts
import { Request, Response } from "express";
import { Order } from "../models/order.model";
import { Cart } from "../models/cart.model";
import { Product } from "../models/product.model";

interface CartItemDto {
    productId: number;
    quantity: number;
}

export class OrderController {

    static async create(req: Request, res: Response) {
        try {
            const { userId, cartItems, paymentInfo } = req.body;
            if (!userId || !cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
                return res.status(400).json({ message: "userId and cartItems are required" });
            }

            let totalPrice = 0;

            for (const item of cartItems as CartItemDto[]) {
                const product = await Product.findByPk(item.productId);
                if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });

                if ((product as any).stock !== undefined && (product as any).stock < item.quantity) {
                    return res.status(400).json({ message: `Not enough stock for product ${product.name}` });
                }

                totalPrice += (product as any).price * item.quantity;

                if ((product as any).stock !== undefined) {
                    (product as any).stock -= item.quantity;
                    await product.save();
                }
            }

            const order = await Order.create({ userId, cartItems, totalPrice, status: "pending", paymentInfo });

            const createdOrder = await Order.findByPk(order.id, { include: [{ model: Cart, include: [Product] }] });

            res.status(201).json({ message: "Order created", order: createdOrder });
        } catch (err) {
            res.status(500).json({ message: "Create error", error: err });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const orders = await Order.findAll({ include: [{ model: Cart, include: [Product] }] });
            res.json(orders);
        } catch (err) {
            res.status(500).json({ message: "Get all error", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id, { include: [{ model: Cart, include: [Product] }] });
            if (!order) return res.status(404).json({ message: "Order not found" });
            res.json(order);
        } catch (err) {
            res.status(500).json({ message: "Get one error", error: err });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { status, paymentInfo } = req.body;
            const order = await Order.findByPk(id);
            if (!order) return res.status(404).json({ message: "Order not found" });

            if (status) order.status = status;
            if (paymentInfo) order.paymentInfo = paymentInfo;

            await order.save();

            const updatedOrder = await Order.findByPk(id, { include: [{ model: Cart, include: [Product] }] });

            res.json({ message: "Order updated", order: updatedOrder });
        } catch (err) {
            res.status(500).json({ message: "Update error", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id);
            if (!order) return res.status(404).json({ message: "Order not found" });

            await order.destroy();
            res.json({ message: "Order deleted", order });
        } catch (err) {
            res.status(500).json({ message: "Delete error", error: err });
        }
    }
}
