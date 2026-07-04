import React from "react";
import { Link } from "react-router-dom";
import { House, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart, wishlist } = useCart();

  const totalItems = cart.reduce( (total, item) => total + item.quantity, 0 );

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md border-b border-gray-800 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-3">
            <House className="w-8 h-8 text-orange-500" />

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wider text-white">
              WDM <span className="text-orange-500">STORE</span>
            </h1>
          </div>
        </Link>

        {/* Right Icons */}
        <div className="flex items-center gap-4">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative p-3 rounded-xl bg-pink-500/10 border border-pink-500/30 hover:bg-pink-500/20 transition duration-300"
          >
            <Heart className="text-pink-500 w-6 h-6" />

            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-pink-600 text-white flex items-center justify-center text-xs font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-3 rounded-xl bg-orange-500/10 border border-orange-500/30 hover:bg-orange-500/20 transition duration-300"
          >
            <ShoppingCart className="text-orange-500 w-6 h-6" />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-600 text-white flex items-center justify-center text-xs font-bold">
                {totalItems}
              </span>
            )}
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;