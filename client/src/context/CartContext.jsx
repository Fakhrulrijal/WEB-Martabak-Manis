import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'martabak_manis_cart_v1';
const DRAFT_DELIVERY_KEY = 'martabak_manis_delivery_draft_v1';

const CartContext = createContext(null);

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadJson(CART_STORAGE_KEY, []));
  const [deliveryDraft, setDeliveryDraft] = useState(() =>
    loadJson(DRAFT_DELIVERY_KEY, {
      customer_name: '',
      whatsapp_number: '',
      desa: 'Sekaran',
      dusun: '',
      rt: '',
      landmark: '',
      notes: '',
    })
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_DELIVERY_KEY, JSON.stringify(deliveryDraft));
    } catch {
      // Ignore storage quota errors
    }
  }, [deliveryDraft]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((product, quantity = 1) => {
    if (!product || product.is_available === false) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.product_id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product_id === product.id
            ? {
                ...item,
                name: product.name,
                category: product.category,
                price: product.price,
                image_url: product.image_url,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          product_id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image_url: product.image_url || null,
          quantity,
        },
      ];
    });
    setToastMessage(`${product.name} ditambahkan ke keranjang`);
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product_id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product_id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.product_id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const updateDeliveryDraft = useCallback((patch) => {
    setDeliveryDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalAmount = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalQuantity,
      totalAmount,
      deliveryDraft,
      isDrawerOpen,
      toastMessage,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      updateDeliveryDraft,
    }),
    [
      items,
      totalQuantity,
      totalAmount,
      deliveryDraft,
      isDrawerOpen,
      toastMessage,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      updateDeliveryDraft,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
