import { create } from 'zustand';
import { Product } from '@/types';

interface CompareStore {
  items: Product[];
  addToCompare: (product: Product) => boolean;
  removeFromCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
}

export const useCompareStore = create<CompareStore>((set, get) => ({
  items: [],
  addToCompare: (product) => {
    const items = get().items;
    if (items.some((i) => i.id === product.id)) return false;
    if (items.length >= 4) {
      return false; // Max 4 products to compare
    }
    set({ items: [...items, product] });
    return true;
  },
  removeFromCompare: (productId) => {
    set({ items: get().items.filter((i) => i.id !== productId) });
  },
  isInCompare: (productId) => {
    return get().items.some((i) => i.id === productId);
  },
  clearCompare: () => {
    set({ items: [] });
  }
}));
