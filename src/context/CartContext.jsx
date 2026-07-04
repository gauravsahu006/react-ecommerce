import { createContext, useContext, useState, useEffect, } from "react";

import { initialProducts } from "../data/product";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const products = initialProducts;

  // CART 
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // WISHLIST 
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Save Cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Save Wishlist
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // ADD TO CART 
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // REMOVE 
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // INCREASE 

  const increaseQuantity = (id) => {
    setCart((prevCart) => prevCart.map((item) => item.id === id
      ? {
        ...item,
        quantity: item.quantity + 1,
      }
      : item));
  };

  // DECREASE 
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) => item.id === id
        ? {
          ...item,
          quantity: item.quantity - 1,
        }
        : item).filter((item) => item.quantity > 0));
  };

  // CLEAR CART 
  const clearCart = () => { setCart([]); };

  // WISHLIST 
  const toggleWishlist = (product) => {

    const exists = wishlist.find((item) => item.id === product.id);

    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => item.id !== product.id)
      );
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  // TOTALS 

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      products, cart, wishlist, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart,
      toggleWishlist, cartCount, totalPrice,
    }} >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);