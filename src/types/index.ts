export type ProductCategory =
  | 'Fashion'
  | 'Electronics'
  | 'Accessories'
  | 'Lifestyle';

export type ProductArtworkKey =
  | 'blazer'
  | 'silk-shirt'
  | 'speaker'
  | 'earphones'
  | 'sunglasses'
  | 'kettle'
  | 'lamp';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  shortDescription: string;
  description: string;
  image?: string;
  artwork?: ProductArtworkKey;
  variants: string[];
  material: string;
  origin: string;
  warranty: string;
  availability: string;
  bestSeller?: boolean;
  featuredOrder?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant: string;
}

export interface AuthUser {
  uid: string;
  name: string;
  email: string;
  provider: 'demo' | 'firebase';
}

export type PaymentMethod = 'cod' | 'upi' | 'card';

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentSummary: string;
  shipping: ShippingDetails;
  status: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}
