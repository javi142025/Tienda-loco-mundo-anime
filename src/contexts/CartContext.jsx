import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((p) => String(p.id) === String(product.id));

      if (idx >= 0) {
        toast.info(`Cantidad actualizada: ${product.name}`);
        return prev.map((p, i) =>
          i === idx ? { ...p, qty: (p.qty || 1) + 1 } : p
        );
      }

      toast.success(`Agregado al carrito: ${product.name}`);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => String(p.id) !== String(id)));
    toast.warn("Producto eliminado del carrito");
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }

    setCart((prev) =>
      prev.map((p) =>
        String(p.id) === String(id) ? { ...p, qty } : p
      )
    );

    toast.info("Cantidad actualizada");
  };

  const clearCart = () => {
    setCart([]);
    toast.warn("Carrito vaciado");
  };

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
