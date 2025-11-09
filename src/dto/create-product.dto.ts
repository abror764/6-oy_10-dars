export interface CreateProductDto {
    name: string;
    description?: string;
    price: number;
    categoryId: number;
    image?: string;
    stock: number;
}
