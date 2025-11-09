import { Request, Response } from "express";
import { Cart } from "../models/cart.model";
import { Product } from "../models/product.model";
import { Category } from "../models/category.model";
import { Op } from "sequelize";

export class CartController {

    static async create(req: Request, res: Response) {
        try {
            const { productId, quantity } = req.body;

            if (!productId || !quantity) {
                return res.status(400).json({ message: "Product ID and quantity are required" });
            }

            const product = await Product.findByPk(productId);
            if (!product) return res.status(404).json({ message: "Product not found" });

            // Stock tekshirish
            if ((product as any).stock !== undefined && (product as any).stock < quantity) {
                return res.status(400).json({ message: "Not enough product in stock" });
            }

            const cart = await Cart.create({ productId, quantity });

            const recommended = await Product.findAll({
                where: {
                    categoryId: product.categoryId,
                    id: { [Op.ne]: product.id }
                },
                limit: 5
            });

            res.status(201).json({ cart, recommended });
        } catch (err) {
            res.status(500).json({ message: "Create error", error: err });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const carts = await Cart.findAll({
                include: [{ model: Product, include: [Category] }]
            });
            res.json(carts);
        } catch (err) {
            res.status(500).json({ message: "Get all error", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const cart = await Cart.findByPk(id, { include: [Product] });
            if (!cart) return res.status(404).json({ message: "Not found" });
            res.json(cart);
        } catch (err) {
            res.status(500).json({ message: "Get one error", error: err });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { quantity } = req.body;

            if (!quantity) return res.status(400).json({ message: "Quantity is required" });

            const cart = await Cart.findByPk(id);
            if (!cart) return res.status(404).json({ message: "Cart item not found" });

            const product = await Product.findByPk(cart.productId);
            if (!product) return res.status(404).json({ message: "Product not found" });

            if ((product as any).stock !== undefined && (product as any).stock < quantity) {
                return res.status(400).json({ message: "Not enough product in stock" });
            }

            cart.quantity = quantity;
            await cart.save();

            res.json({ message: "Updated", cart });
        } catch (err) {
            res.status(500).json({ message: "Update error", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const count = await Cart.destroy({ where: { id } });
            if (!count) return res.status(404).json({ message: "Not found" });
            res.json({ message: "Deleted" });
        } catch (err) {
            res.status(500).json({ message: "Delete error", error: err });
        }
    }
}
