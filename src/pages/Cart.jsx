import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice, } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-4">
        <ShoppingBag size={80} className="text-orange-500 mb-6" />

        <h1 className="text-3xl font-bold mb-3"> Your Cart is Empty </h1>

        <p className="text-gray-400 mb-8"> Looks like you haven't added anything yet. </p>

        <Link to="/">
          <button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-xl font-bold transition">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-5">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-10">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cart.map((item) => (

              <div key={item.id} className="bg-gray-900 rounded-2xl border border-gray-800 p-5 flex flex-col md:flex-row gap-6 items-center">

                <img src={item.image} alt={item.name} className="w-40 h-40 object-contain bg-white rounded-xl p-3" />

                <div className="flex-1">

                  <h2 className="text-white text-xl font-bold"> {item.name} </h2>

                  <p className="text-orange-500 text-2xl font-bold mt-2"> ₹{item.price.toLocaleString()} </p>

                  <div className="flex items-center gap-4 mt-6">

                    <button onClick={() => decreaseQuantity(item.id)} className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700" >
                      <Minus className="text-white" size={18} />
                    </button>

                    <span className="text-white text-xl font-bold">
                      {item.quantity}
                    </span>

                    <button onClick={() => increaseQuantity(item.id)} className="bg-orange-600 p-2 rounded-lg hover:bg-orange-700" >
                      <Plus className="text-white" size={18} />
                    </button>

                  </div>

                </div>

                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-400" >
                  <Trash2 size={28} />
                </button>

              </div>

            ))}

          </div>

          {/* Summary */}

          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 h-fit sticky top-28">

            <h2 className="text-2xl text-white font-bold mb-6"> Order Summary </h2>

            <div className="flex justify-between text-gray-300 mb-4"> <span>Items</span> <span>{cart.length}</span> </div>

            <div className="flex justify-between text-gray-300 mb-6"> <span>Total</span>
              <span className="text-orange-500 font-bold text-xl">  ₹{totalPrice.toLocaleString()} </span>
            </div>

            <Link to="/checkout">
              <button className="w-full bg-orange-600 hover:bg-orange-700 py-4 rounded-xl text-white font-bold text-lg transition">
                Proceed to Checkout
              </button>
            </Link>

            <Link to="/">
              <button className="w-full mt-4 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-4 rounded-xl font-bold transition">
                Continue Shopping
              </button>
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;