export interface CreateOrderDto {
    userId: number;
    cartItems: { productId: number; quantity: number }[];
    firstname: string;
    companyName?: string;
    streetAddress: string;
    optional?: string;
    townCity: string;
    phoneNumber: string;
    emailAddress: string;
    paymentMethod: string;
}
