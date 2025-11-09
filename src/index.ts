// src/index.ts
import express from "express";
import dotenv from "dotenv";

// Models
import { User } from "./models/user.model";
import { Product } from "./models/product.model";
import { Category } from "./models/category.model";
import { Cart } from "./models/cart.model";
import { Order } from "./models/order.model";
import { Like } from "./models/like.model";

dotenv.config();

const app = express();
app.use(express.json());

// ====== Routes ======

// Health check
app.get("/", (req, res) => {
    res.send("Backend Sequelize bilan ishlayapti!");
});

// Users
app.get("/users", async (req, res) => {
    try {
        const users = await User.findAll({
            include: [Order, Like]
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Error fetching users", error: err });
    }
});

// Products
app.get("/products", async (req, res) => {
    try {
        const products = await Product.findAll({
            include: [Category, Like]
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Error fetching products", error: err });
    }
});

// Categories
app.get("/categories", async (req, res) => {
    try {
        const categories = await Category.findAll({
            include: [Product]
        });
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: "Error fetching categories", error: err });
    }
});

// Carts
app.get("/carts", async (req, res) => {
    try {
        const carts = await Cart.findAll({
            include: [{ model: Product, include: [Category] }]
        });
        res.json(carts);
    } catch (err) {
        res.status(500).json({ message: "Error fetching carts", error: err });
    }
});

// Orders
app.get("/orders", async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [
                { model: User },
                { model: Cart, include: [Product] }
            ]
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: "Error fetching orders", error: err });
    }
});

// Likes
app.get("/likes", async (req, res) => {
    try {
        const likes = await Like.findAll({
            include: [User, Product]
        });
        res.json(likes);
    } catch (err) {
        res.status(500).json({ message: "Error fetching likes", error: err });
    }
});

// ====== Server ======
const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda Sequelize bilan ishlayapti`);
});
