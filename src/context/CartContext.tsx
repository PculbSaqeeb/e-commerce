import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "../types/product";

interface CartItem extends Product {
  quantity: number;
}
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeToCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    const itemIndex = cart.findIndex((item) => item.id === product.id);

    if (itemIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[itemIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeToCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    const updatedCart = [...cart];

    const itemIndex = updatedCart.findIndex((item) => item.id === id);

    if (itemIndex !== -1) {
      const newQuantity = updatedCart[itemIndex].quantity + quantity;
      updatedCart[itemIndex].quantity = Math.max(1, newQuantity);
      setCart(updatedCart);
    }
  };

  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].quantity;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeToCart,
        updateQuantity,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
