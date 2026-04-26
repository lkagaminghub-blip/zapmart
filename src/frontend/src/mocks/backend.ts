import type { backendInterface, Product, Cart, Order, UserProfile, Address, OrderItem } from "../backend";
import { Category, OrderStatus, PaymentMethod } from "../backend";

const sampleAddress: Address = {
  id: "addr-1",
  street: "123 Main St",
  city: "New York",
  isDefault: true,
  landmark: "Near Central Park",
  pincode: "10001",
};

const sampleProducts: Product[] = [
  {
    id: "p1",
    name: "Organic Gala Apples, 1kg",
    brand: "FreshFarm",
    category: Category.FruitsVeggies,
    price: 4.99,
    originalPrice: 6.99,
    discountPercent: BigInt(25),
    unit: "1kg",
    description: "Fresh organic gala apples",
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200",
    inStock: true,
  },
  {
    id: "p2",
    name: "Coca-Cola Zero, Zero",
    brand: "Coca-Cola",
    category: Category.Beverages,
    price: 12.99,
    originalPrice: 17.99,
    discountPercent: BigInt(25),
    unit: "6-pack",
    description: "Zero sugar cola",
    imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200",
    inStock: true,
  },
  {
    id: "p3",
    name: "Organic Snacks, 1pk",
    brand: "NatureSnacks",
    category: Category.Snacks,
    price: 12.99,
    originalPrice: 17.99,
    discountPercent: BigInt(25),
    unit: "1pack",
    description: "Healthy organic snacks",
    imageUrl: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=200",
    inStock: true,
  },
  {
    id: "p4",
    name: "Whole Milk, 1L",
    brand: "DairyFresh",
    category: Category.Dairy,
    price: 2.49,
    originalPrice: 3.29,
    discountPercent: BigInt(20),
    unit: "1L",
    description: "Full-fat whole milk",
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200",
    inStock: true,
  },
  {
    id: "p5",
    name: "Greek Yogurt, 500g",
    brand: "YogurtCo",
    category: Category.Dairy,
    price: 3.99,
    originalPrice: 5.49,
    discountPercent: BigInt(30),
    unit: "500g",
    description: "Creamy Greek-style yogurt",
    imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200",
    inStock: true,
  },
  {
    id: "p6",
    name: "Orange Juice, 1L",
    brand: "TropiFresh",
    category: Category.Beverages,
    price: 4.49,
    originalPrice: 5.99,
    discountPercent: BigInt(25),
    unit: "1L",
    description: "Freshly squeezed orange juice",
    imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200",
    inStock: true,
  },
];

const sampleCart: Cart = {
  userId: "user-1",
  updatedAt: BigInt(Date.now()),
  items: [
    { productId: "p1", quantity: BigInt(2) },
    { productId: "p2", quantity: BigInt(1) },
  ],
};

const sampleUserProfile: UserProfile = {
  userId: "user-1",
  name: "Alex Johnson",
  email: "alex@example.com",
  phone: "+1-555-0123",
  createdAt: BigInt(Date.now()),
  addresses: [sampleAddress],
};

const sampleOrder: Order = {
  id: "order-1",
  userId: "user-1",
  items: [
    {
      productId: "p1",
      productName: "Organic Gala Apples, 1kg",
      imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200",
      quantity: BigInt(2),
      price: 4.99,
    },
  ],
  totalAmount: 22.47,
  deliveryFee: 2.99,
  tax: 1.5,
  status: OrderStatus.Delivered,
  deliveryAddress: sampleAddress,
  paymentMethod: PaymentMethod.Card,
  estimatedDeliveryMins: BigInt(10),
  placedAt: BigInt(Date.now() - 86400000),
};

export const mockBackend: backendInterface = {
  getProducts: async () => sampleProducts,
  getProductById: async (id) => sampleProducts.find((p) => p.id === id) ?? null,
  getProductsByCategory: async (category) => sampleProducts.filter((p) => p.category === category),
  searchProducts: async (term) =>
    sampleProducts.filter((p) => p.name.toLowerCase().includes(term.toLowerCase())),
  getCart: async () => sampleCart,
  updateCart: async () => undefined,
  clearCart: async () => undefined,
  getOrders: async () => [sampleOrder],
  getOrderById: async (id) => (id === "order-1" ? sampleOrder : null),
  placeOrder: async (_items, totalAmount, deliveryFee, tax, paymentMethod, deliveryAddress) => ({
    ...sampleOrder,
    id: `order-${Date.now()}`,
    totalAmount,
    deliveryFee,
    tax,
    paymentMethod,
    deliveryAddress,
    placedAt: BigInt(Date.now()),
  }),
  getUserProfile: async () => sampleUserProfile,
  updateUserProfile: async (name, email, phone) => ({
    ...sampleUserProfile,
    name,
    email,
    phone,
  }),
  addAddress: async (address) => ({
    ...sampleUserProfile,
    addresses: [...sampleUserProfile.addresses, address],
  }),
  updateAddress: async (address) => ({
    ...sampleUserProfile,
    addresses: sampleUserProfile.addresses.map((a) => (a.id === address.id ? address : a)),
  }),
  deleteAddress: async (addressId) => ({
    ...sampleUserProfile,
    addresses: sampleUserProfile.addresses.filter((a) => a.id !== addressId),
  }),
};
