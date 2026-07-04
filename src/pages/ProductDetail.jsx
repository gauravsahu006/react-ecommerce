import React from "react";
import { useParams, Link } from "react-router-dom";
import { initialProducts } from "../data/product";

const ProductDetail = () => {
  const { id } = useParams();

  const product = initialProducts.find((item) => item.id === Number(id));

  if (!product) {
    return (<h1 className="text-white text-center mt-20"> Product Not Found </h1>);
  }

  return (
    <div className="min-h-screen bg-[#020617] p-8 text-white">

      {/* Main Container */}
      <div className=" max-w-7xl mx-auto bg-[#06132a] rounded-3xl border border-gray-800 p-10">

        {/* Back Button */}
        <Link to="/" className=" text-gray-400 hover:text-orange-400 transition text-lg"> ← Back to All Products </Link>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-16 mt-12 items-start">

          {/* Left Image */}
          <div className=" bg-white rounded-2xl border-4 border-gray-700 shadow-xl p-8 overflow-hidden">
            <img src={product.image} alt={product.name} className=" w-full h-105 object-contain transition-transform duration-300 hover:scale-105" />
          </div>

          {/* Right Content */}
          <div>

            {/* Product Name */}
            <h1 className=" text-3xl font-bold leading-tight hover:text-orange-400 transition" > {product.name} </h1>

            {/* Price */}
            <p className="text-orange-500 text-4xl font-bold mt-5"> ₹{product.price}.00 </p>

            {/* Product Overview */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold"> 🏷 Product Overview </h2>

              <hr className="border-gray-600 mt-3" />

              <p className="text-gray-400 mt-4 leading-7"> {product.description} </p>
            </div>

            {/* Feature Box */}
            <div className=" bg-slate-800 rounded-2xl p-6 mt-6  space-y-4  border border-gray-700">
              <p>⚡ High-Quality, Professional Grade Materials</p>
              <p>⚡ Comprehensive 1-Year Manufacturer Warranty</p>
              <p>⚡ Immediate Shipping for In-Stock Items</p>
            </div>

            {/* Add To Cart */}
            <button className=" w-full mt-8 bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-full font-bold text-lg transition" >
              🛒 ADD TO CART
            </button>

            {/* Keep Shopping */}
            <Link to="/">
              <button className=" w-full mt-5 border border-orange-500 text-orange-500 py-4 rounded-full font-bold text-lg hover:bg-orange-500 hover:text-white transition">
                KEEP SHOPPING
              </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;