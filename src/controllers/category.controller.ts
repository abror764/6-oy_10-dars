// src/controllers/category.controller.ts
import { Request, Response } from "express";
import { Category } from "../models/category.model";
import { Product } from "../models/product.model";

export class CategoryController {

    static async create(req: Request, res: Response) {
        try {
            const { name } = req.body;
            if (!name) {
                return res.status(400).json({ message: "Category name is required" });
            }

            const category = await Category.create({ name });
            res.status(201).json(category);
        } catch (err) {
            res.status(500).json({ message: "Create error", error: err });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const categories = await Category.findAll({
                include: [Product]
            });
            res.json(categories);
        } catch (err) {
            res.status(500).json({ message: "Get all error", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id, {
                include: [Product]
            });
            if (!category) return res.status(404).json({ message: "Category not found" });
            res.json(category);
        } catch (err) {
            res.status(500).json({ message: "Get one error", error: err });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name } = req.body;

            if (!name) return res.status(400).json({ message: "Category name is required" });

            const [count] = await Category.update({ name }, { where: { id }, returning: true });
            if (!count) return res.status(404).json({ message: "Category not found" });

            const updatedCategory = await Category.findByPk(id, { include: [Product] });
            res.json({ message: "Updated", category: updatedCategory });
        } catch (err) {
            res.status(500).json({ message: "Update error", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id);
            if (!category) return res.status(404).json({ message: "Category not found" });

            await category.destroy();
            res.json({ message: "Deleted", category });
        } catch (err) {
            res.status(500).json({ message: "Delete error", error: err });
        }
    }
}
