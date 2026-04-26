import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    userId: UserId;
    name: string;
    createdAt: Timestamp;
    email: string;
    addresses: Array<Address>;
    phone: string;
}
export interface Product {
    id: ProductId;
    inStock: boolean;
    originalPrice: number;
    name: string;
    unit: string;
    description: string;
    discountPercent: bigint;
    imageUrl: string;
    category: Category;
    brand: string;
    price: number;
}
export type Timestamp = bigint;
export interface Address {
    id: AddressId;
    street: string;
    city: string;
    isDefault: boolean;
    landmark: string;
    pincode: string;
}
export interface OrderItem {
    productId: ProductId;
    productName: string;
    imageUrl: string;
    quantity: bigint;
    price: number;
}
export interface Order {
    id: OrderId;
    tax: number;
    status: OrderStatus;
    deliveryAddress: Address;
    paymentMethod: PaymentMethod;
    deliveryFee: number;
    userId: UserId;
    estimatedDeliveryMins: bigint;
    totalAmount: number;
    placedAt: Timestamp;
    items: Array<OrderItem>;
}
export type UserId = string;
export type AddressId = string;
export interface Cart {
    userId: UserId;
    updatedAt: Timestamp;
    items: Array<CartItem>;
}
export type ProductId = string;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export type OrderId = string;
export enum Category {
    FruitsVeggies = "FruitsVeggies",
    Beverages = "Beverages",
    Dairy = "Dairy",
    PersonalCare = "PersonalCare",
    Snacks = "Snacks",
    Other = "Other"
}
export enum OrderStatus {
    OnTheWay = "OnTheWay",
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    Preparing = "Preparing",
    Cancelled = "Cancelled"
}
export enum PaymentMethod {
    COD = "COD",
    UPI = "UPI",
    Card = "Card"
}
export interface backendInterface {
    addAddress(address: Address): Promise<UserProfile>;
    clearCart(): Promise<void>;
    deleteAddress(addressId: AddressId): Promise<UserProfile>;
    getCart(): Promise<Cart>;
    getOrderById(orderId: OrderId): Promise<Order | null>;
    getOrders(): Promise<Array<Order>>;
    getProductById(id: ProductId): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getUserProfile(): Promise<UserProfile | null>;
    placeOrder(items: Array<OrderItem>, totalAmount: number, deliveryFee: number, tax: number, paymentMethod: PaymentMethod, deliveryAddress: Address): Promise<Order>;
    searchProducts(term: string): Promise<Array<Product>>;
    updateAddress(address: Address): Promise<UserProfile>;
    updateCart(items: Array<CartItem>): Promise<void>;
    updateUserProfile(name: string, email: string, phone: string): Promise<UserProfile>;
}
