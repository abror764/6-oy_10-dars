import { Product } from "../models/product.model";

export const recommendProducts = (products: Product[], categoryId: number, excludeProductId?: number) => {
  return products.filter((p: Product) => p.categoryId === categoryId && p.id !== excludeProductId);
};
