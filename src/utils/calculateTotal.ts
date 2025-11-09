import { Product } from "../models/product.model";
import { CartItem } from "../models/cart.model";

export const calculateTotal = (items: CartItem[], products: Product[]): number => {
    return items.reduce((total, item) => {
        const product = products.find((p: Product) => p.id === item.productId);
        if (!product) return total;
        return total + product.price * item.quantity;
    }, 0);
};
