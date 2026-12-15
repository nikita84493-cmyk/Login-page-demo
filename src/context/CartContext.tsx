import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CartItem,
  Order,
  PaymentMethod,
  Product,
  ShippingDetails,
} from '../types';
import { generateOrderId } from '../utils/format';

const CART_STORAGE_KEY = 'luxora_cart_v1';
const ORDERS_STORAGE_KEY = 'luxora_orders_v1';
export const FREE_SHIPPING_THRESHOLD = 15000;
export const STANDARD_SHIPPING_FEE = 499;

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  orders: Order[];
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  removeFromCart: (productId: string, selectedVariant: string) => void;
  updateQuantity: (
    productId: string,
    selectedVariant: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  placeOrder: (params: {
    userId: string;
    shipping: ShippingDetails;
    paymentMethod: PaymentMethod;
    paymentSummary: string;
  }) => Order;
  getOrderById: (orderId: string) => Order | undefined;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [orders, setOrders] = useState<Order[]>(loadStoredOrders);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variant?: string) => {
      const resolvedVariant = variant || product.variants[0] || 'Standard';
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.selectedVariant === resolvedVariant
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          { product, quantity, selectedVariant: resolvedVariant },
        ];
      });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, selectedVariant: string) => {
      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.selectedVariant === selectedVariant
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, selectedVariant: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, selectedVariant);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId &&
          item.selectedVariant === selectedVariant
            ? { ...item, quantity: Math.min(quantity, 20) }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [items.length, subtotal]);

  const total = useMemo(() => subtotal + shippingFee, [subtotal, shippingFee]);

  const placeOrder = useCallback(
    ({
      userId,
      shipping,
      paymentMethod,
      paymentSummary,
    }: {
      userId: string;
      shipping: ShippingDetails;
      paymentMethod: PaymentMethod;
      paymentSummary: string;
    }) => {
      const order: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        userId,
        items: [...items],
        subtotal,
        shippingFee,
        total,
        paymentMethod,
        paymentSummary,
        shipping,
        status: 'Confirmed (Demo Order)',
      };
      setOrders((prev) => [order, ...prev]);
      setItems([]);
      setIsDrawerOpen(false);
      return order;
    },
    [items, subtotal, shippingFee, total]
  );

  const getOrderById = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId),
    [orders]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        cartCount,
        subtotal,
        shippingFee,
        total,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
        getOrderById,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
