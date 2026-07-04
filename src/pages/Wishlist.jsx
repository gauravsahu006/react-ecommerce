import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useCart();

  return (
    <div className="min-h-screen bg-[#020617] px-6 py-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
          <Heart className="text-red-500 fill-red-500" /> My Wishlist
          <span className="text-orange-500 text-2xl"> ({wishlist.length}) </span>
        </h1>

        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">

            <Heart size={80} className="text-gray-600 mb-6" />

            <h2 className="text-3xl font-bold text-white"> Your Wishlist is Empty </h2>

            <p className="text-gray-400 mt-3"> Save your favourite products here. </p>

            <Link to="/" className="mt-8 bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-xl text-white font-bold transition" >
              Continue Shopping
            </Link>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default Wishlist;