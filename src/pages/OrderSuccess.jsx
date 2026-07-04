import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const OrderSuccess = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-10 max-w-lg w-full text-center">

        <CheckCircle size={90} className="text-green-500 mx-auto mb-6"/>

        <h1 className="text-4xl font-bold text-white"> Order Placed! </h1>

        <p className="text-gray-400 mt-4 leading-7"> Thank you for shopping with us. <br /> Your order has been placed successfully.</p>

        <div className="mt-8 bg-gray-800 rounded-xl p-5">
          <p className="text-gray-300"> Order ID </p>

          <h2 className="text-orange-500 text-2xl font-bold mt-2"> #WDM{Math.floor(Math.random() * 1000000)} </h2>
        </div>

        <Link to="/">
          <button className="w-full mt-8 bg-orange-600 hover:bg-orange-700 py-4 rounded-xl text-white font-bold transition">
            Continue Shopping </button>
        </Link>

      </div>

    </div>
  );
};

export default OrderSuccess;