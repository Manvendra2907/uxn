import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, ProductVariant, Coupon } from '@/types';
import { MOCK_COUPONS } from '@/lib/mockData';

interface CartStore {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  addItem: (product: Product, selectedVariant?: ProductVariant, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getGstAmount: () => number;
  getShippingFee: () => number;
  getGrandTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,

      addItem: (product, selectedVariant, quantity = 1) => {
        const items = get().items;
        const variantId = selectedVariant ? selectedVariant.id : 'default';
        const cartItemId = `${product.id}-${variantId}`;

        const existingIndex = items.findIndex((i) => i.id === cartItemId);

        if (existingIndex > -1) {
          const updated = [...items];
          updated[existingIndex].quantity += quantity;
          set({ items: updated });
        } else {
          set({
            items: [
              ...items,
              {
                id: cartItemId,
                productId: product.id,
                product,
                selectedVariant,
                quantity
              }
            ]
          });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) => (item.id === id ? { ...item, quantity } : item))
        });
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null });
      },

      applyCoupon: (code) => {
        const cleanCode = code.trim().toUpperCase();
        const found = MOCK_COUPONS.find((c) => c.code === cleanCode && c.isActive);

        if (!found) {
          return { success: false, message: 'Invalid or expired coupon code' };
        }

        const subtotal = get().getSubtotal();
        if (subtotal < found.minOrderValue) {
          return {
            success: false,
            message: `Minimum order value of ₹${found.minOrderValue} required for coupon ${cleanCode}`
          };
        }

        set({ appliedCoupon: found });
        return { success: true, message: `Coupon ${cleanCode} applied successfully!` };
      },

      removeCoupon: () => {
        set({ appliedCoupon: null });
      },

      getSubtotal: () => {
        return get().items.reduce((sum, item) => {
          const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
          return sum + itemPrice * item.quantity;
        }, 0);
      },

      getDiscountAmount: () => {
        const coupon = get().appliedCoupon;
        const subtotal = get().getSubtotal();
        if (!coupon || subtotal < coupon.minOrderValue) return 0;

        if (coupon.discountType === 'PERCENTAGE') {
          const calculated = (subtotal * coupon.discountValue) / 100;
          return coupon.maxDiscount ? Math.min(calculated, coupon.maxDiscount) : calculated;
        } else {
          return coupon.discountValue;
        }
      },

      getGstAmount: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscountAmount();
        const taxableAmount = Math.max(0, subtotal - discount);
        return Math.round((taxableAmount * 18) / 100);
      },

      getShippingFee: () => {
        const subtotal = get().getSubtotal();
        // Free shipping above ₹799
        if (subtotal >= 799 || subtotal === 0) return 0;
        return 49;
      },

      getGrandTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscountAmount();
        const shipping = get().getShippingFee();
        return Math.max(0, subtotal - discount + shipping);
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'dropship-cart-storage'
    }
  )
);
