export type Role = 'USER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image: string;
  itemCount: number;
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  color?: string;
  colorHex?: string;
  size?: string;
  stock: number;
  price: number;
  originalPrice: number;
  supplierSku: string;
  supplierCost: number;
  image?: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  likes: number;
  images?: string[];
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  supplierSku: string;
  supplierCost: number;
  brand: string;
  category: string;
  categorySlug: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFlashSale?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  codAvailable: boolean;
  gstRate: number; // e.g. 18 for 18%
  images: string[];
  videoUrl?: string;
  variants?: ProductVariant[];
  features: string[];
  specifications: Record<string, string>;
  reviews: Review[];
  frequentlyBoughtTogetherIds?: string[];
}

export interface CartItem {
  id: string; // unique cart item id (product id + variant id)
  productId: string;
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
}

export interface ShippingAddress {
  id?: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
}

export type PaymentMethod = 'UPI' | 'CARD' | 'NET_BANKING' | 'COD';

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  variantName?: string;
  supplierSku: string;
  supplierCost: number;
}

export interface Order {
  id: string;
  trackingNumber: string;
  courierName?: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  gstAmount: number;
  shippingFee: number;
  codFee: number;
  discountAmount: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED';
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  supplierCostTotal: number;
  netProfit: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  expiryDate: string;
  isActive: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  bgGradient: string;
  active: boolean;
}

export interface DropshippingMetrics {
  totalRevenue: number;
  totalOrders: number;
  totalSupplierCost: number;
  totalAdSpend: number;
  totalNetProfit: number;
  averageMargin: number;
  pendingCodFulfillments: number;
}

export interface PincodeInfo {
  pincode: string;
  city: string;
  state: string;
  codAvailable: boolean;
  deliveryDays: number;
  courier: string;
}

export interface FilterState {
  category: string;
  brand: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  codOnly: boolean;
  inStockOnly: boolean;
  sortBy: 'popularity' | 'price-low' | 'price-high' | 'rating' | 'newest';
  searchQuery: string;
}
