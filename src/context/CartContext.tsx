import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Product } from "../types/product";
import { toast } from 'react-toastify';

interface CartItem extends Product {
  quantity: number;
}
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeToCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {

  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    const itemIndex = cart.findIndex((item) => item.id === product.id);

    if (itemIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[itemIndex].quantity += 1;
      setCart(updatedCart);
      toast.success(`${product.title} quantity updated!`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(`${product.title} added to cart!`);
    }
  };

  const removeToCart = (id: number) => {
    const item = cart.find(i => i.id === id);
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (item) toast.success(`${item.title} removed from cart`);
  };

  const updateQuantity = (id: number, quantity: number) => {
    const updatedCart = [...cart];

    const itemIndex = updatedCart.findIndex((item) => item.id === id);

    if (itemIndex !== -1) {
      const newQuantity = updatedCart[itemIndex].quantity + quantity;
      updatedCart[itemIndex].quantity = Math.max(1, newQuantity);
      setCart(updatedCart);
      
      if (quantity > 0) {
        toast.success("Quantity increased");
      } else if (updatedCart[itemIndex].quantity > 1) {
        toast.success("Quantity decreased");
      }
    }
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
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
        clearCart,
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
