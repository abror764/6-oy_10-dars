// src/controllers/product.controller.ts
import { Request, Response } from "express";
import { Product } from "../models/product.model";
import { Category } from "../models/category.model";
import { Like } from "../models/like.model";
import { Op } from "sequelize";

export class ProductController {

    static async create(req: Request, res: Response) {
        try {
            const { name, price, stock, categoryId } = req.body;

            if (!name || price === undefined || stock === undefined || !categoryId) {
                return res.status(400).json({ message: "name, price, stock, and categoryId are required" });
            }

            const category = await Category.findByPk(categoryId);
            if (!category) return res.status(404).json({ message: "Category not found" });

            const product = await Product.create({ name, price, stock, categoryId });

            res.status(201).json({ message: "Product created", product });
        } catch (err) {
            res.status(500).json({ message: "Create error", error: err });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const products = await Product.findAll({
                include: [
                    { model: Category },
                    { model: Like }
                ]
            });
            res.json(products);
        } catch (err) {
            res.status(500).json({ message: "Get all error", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const product = await Product.findByPk(id, {
                include: [
                    { model: Category },
                    { model: Like }
                ]
            });
            if (!product) return res.status(404).json({ message: "Product not found" });

            const recommended = await Product.findAll({
                where: {
                    categoryId: product.categoryId,
                    id: { [Op.ne]: product.id }
                },
                limit: 5
            });

            res.json({ product, recommended });
        } catch (err) {
            res.status(500).json({ message: "Get one error", error: err });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, price, stock, categoryId } = req.body;

            const product = await Product.findByPk(id);
            if (!product) return res.status(404).json({ message: "Product not found" });

            if (name !== undefined) product.name = name;
            if (price !== undefined) product.price = price;
            if (stock !== undefined) product.stock = stock;
            if (categoryId !== undefined) {
                const category = await Category.findByPk(categoryId);
                if (!category) return res.status(404).json({ message: "Category not found" });
                product.categoryId = categoryId;
            }

            await product.save();
            res.json({ message: "Product updated", product });
        } catch (err) {
            res.status(500).json({ message: "Update error", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const product = await Product.findByPk(id);
            if (!product) return res.status(404).json({ message: "Product not found" });

            await product.destroy();
            res.json({ message: "Product deleted", product });
        } catch (err) {
            res.status(500).json({ message: "Delete error", error: err });
        }
    }
}
