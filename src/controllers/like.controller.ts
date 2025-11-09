// src/controllers/like.controller.ts
import { Request, Response } from "express";
import { Like } from "../models/like.model";
import { Product } from "../models/product.model";
import { User } from "../models/user.model";

export class LikeController {

    static async create(req: Request, res: Response) {
        try {
            const { userId, productId } = req.body;
            if (!userId || !productId) {
                return res.status(400).json({ message: "userId and productId are required" });
            }

            const existing = await Like.findOne({ where: { userId, productId } });
            if (existing) return res.status(400).json({ message: "Product already liked by this user" });

            const like = await Like.create({ userId, productId });
            const createdLike = await Like.findByPk(like.id, { include: [User, Product] });

            res.status(201).json({ message: "Like created", like: createdLike });
        } catch (err) {
            res.status(500).json({ message: "Error creating like", error: err });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const likes = await Like.findAll({ include: [User, Product] });
            res.json(likes);
        } catch (err) {
            res.status(500).json({ message: "Error fetching likes", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const like = await Like.findByPk(req.params.id, { include: [User, Product] });
            if (!like) return res.status(404).json({ message: "Like not found" });
            res.json(like);
        } catch (err) {
            res.status(500).json({ message: "Error fetching like", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const like = await Like.findByPk(req.params.id);
            if (!like) return res.status(404).json({ message: "Like not found" });

            await like.destroy();
            res.json({ message: "Like deleted", like });
        } catch (err) {
            res.status(500).json({ message: "Error deleting like", error: err });
        }
    }
}
