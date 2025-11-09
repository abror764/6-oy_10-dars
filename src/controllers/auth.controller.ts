import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const refreshTokens: string[] = [];

export class AuthController {

    static async register(req: Request, res: Response) {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ message: "Username and password are required" });
            }

            const existingUser = await User.findOne({ where: { username } });
            if (existingUser) return res.status(400).json({ message: "Username already exists" });

            const hash = await bcrypt.hash(password, 10);
            const user = await User.create({ username, password: hash });

            const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: "15m" });
            const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET!, { expiresIn: "7d" });

            refreshTokens.push(refreshToken);

            res.status(201).json({
                message: "User created",
                user: { id: user.id, username: user.username },
                accessToken,
                refreshToken
            });
        } catch (err) {
            res.status(500).json({ message: "Register error", error: err });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ message: "Username and password are required" });
            }

            const user = await User.findOne({ where: { username } });
            if (!user) return res.status(404).json({ message: "User not found" });

            const valid = await bcrypt.compare(password, user.password);
            if (!valid) return res.status(401).json({ message: "Invalid password" });

            const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: "15m" });
            const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET!, { expiresIn: "7d" });

            refreshTokens.push(refreshToken);

            res.json({
                message: "Logged in",
                user: { id: user.id, username: user.username },
                accessToken,
                refreshToken
            });
        } catch (err) {
            res.status(500).json({ message: "Login error", error: err });
        }
    }

    static async logout(req: Request, res: Response) {
        try {
            const { token } = req.body;
            if (!token) return res.status(400).json({ message: "Refresh token missing" });

            const index = refreshTokens.indexOf(token);
            if (index > -1) refreshTokens.splice(index, 1);

            res.json({ message: "Logged out successfully" });
        } catch (err) {
            res.status(500).json({ message: "Logout error", error: err });
        }
    }

    static async refreshToken(req: Request, res: Response) {
        try {
            const { token } = req.body;
            if (!token) return res.status(400).json({ message: "Refresh token missing" });

            if (!refreshTokens.includes(token)) {
                return res.status(403).json({ message: "Refresh token invalid" });
            }

            const payload: any = jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
            const user = await User.findByPk(payload.id);
            if (!user) return res.status(404).json({ message: "User not found" });

            const newAccessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: "15m" });

            res.json({ accessToken: newAccessToken });
        } catch (err) {
            res.status(401).json({ message: "Invalid refresh token", error: err });
        }
    }
}
