import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Heart } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist, } = useCart();

  const isWishlisted = wishlist.some( (item) => item.id === product.id );

  return (
    <div className=" group  bg-gray-900 rounded-2xl overflow-hidden border  border-gray-800  hover:border-orange-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 ">

      <Link to={`/product/${product.id}`}>
        <div className="relative h-60 bg-white overflow-hidden">

          {/* SALE */}
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10"> SALE </span>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();

              toggleWishlist(product);

              if (isWishlisted) {
                toast("Removed from Wishlist");
              } else {
                toast.success("Added to Wishlist ❤️");
              }
            }}
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg z-10 hover:scale-110 transition">

            <Heart size={20} className={ isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600" }/>

          </button>

          {/* Image */}
          <img src={product.image} alt={product.name} className="w-full h-full object-contain transition duration-500 group-hover:scale-110"/>

          {/* Price */}
          <span className="absolute bottom-3 right-3 bg-orange-600 text-white px-3 py-2 rounded-xl shadow-lg font-bold">
            ₹{product.price.toLocaleString()}
          </span>

        </div>
      </Link>

      <div className="p-5">

        <h2 className="text-white text-lg font-bold line-clamp-1 group-hover:text-orange-400 transition"> {product.name} </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">

          {[1, 2, 3, 4, 5].map((star) => ( <Star key={star} size={15} className="fill-yellow-400 text-yellow-400"/> ))}

          <span className="text-gray-400 text-sm ml-2"> ({product.rating || 4.8}) </span>

        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mt-3 line-clamp-2 min-h-12"> {product.description} </p>

        {/* Category */}
        <div className="mt-4">
          <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs"> {product.category} </span>
        </div>

        {/* Price */}
        <div className="mt-5">

          <div className="flex items-center gap-3">

            <span className="text-orange-500 text-2xl font-bold">
              ₹{product.price.toLocaleString()}
            </span>

            <span className="text-gray-500 line-through">
              ₹{( product.oldPrice || product.price + 10000 ).toLocaleString()}
            </span>

          </div>

          <div className="flex items-center gap-2 mt-2">

            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
              {product.discount || 10}% OFF
            </span>

            <span className="text-green-500 text-sm font-semibold">
              ✔ {product.stock || "In Stock"}
            </span>

          </div>

        </div>

        {/* Add to Cart */}
        <button
          onClick={(e) => {
            e.preventDefault();

            addToCart(product);

            toast.success(`${product.name} added to cart!`);
          }}
          
          className=" w-full mt-6 bg-orange-600 hover:bg-orange-700 py-3 rounded-xl text-white font-bold flex justify-center items-center gap-2 transition ">

          <ShoppingCart size={18} />
          ADD TO CART
        </button>

      </div>
    </div>
  );
};

export default ProductCard;