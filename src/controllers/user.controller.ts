// src/controllers/user.controller.ts
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model";

export class UserController {

    static async getAll(req: Request, res: Response) {
        try {
            const users = await User.findAll({
                attributes: { exclude: ["password"] }
            });
            res.json(users);
        } catch (err) {
            res.status(500).json({ message: "Error fetching users", error: err });
        }
    }

    static async getOne(req: Request, res: Response) {
        try {
            const user = await User.findByPk(req.params.id, {
                attributes: { exclude: ["password"] }
            });
            if (!user) return res.status(404).json({ message: "User not found" });
            res.json(user);
        } catch (err) {
            res.status(500).json({ message: "Error fetching user", error: err });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const user = await User.findByPk(req.params.id);
            if (!user) return res.status(404).json({ message: "User not found" });

            const { username, email, password } = req.body;

            if (username) user.username = username;
            if (email) user.email = email;

            if (password) {
                const hash = await bcrypt.hash(password, 10);
                user.password = hash;
            }

            await user.save();

            const updatedUser = await User.findByPk(req.params.id, {
                attributes: { exclude: ["password"] }
            });

            res.json({ message: "User updated", user: updatedUser });
        } catch (err) {
            res.status(500).json({ message: "Error updating user", error: err });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const user = await User.findByPk(req.params.id);
            if (!user) return res.status(404).json({ message: "User not found" });

            await user.destroy();
            res.json({ message: "User deleted", user: { id: user.id, username: user.username, email: user.email } });
        } catch (err) {
            res.status(500).json({ message: "Error deleting user", error: err });
        }
    }
}
