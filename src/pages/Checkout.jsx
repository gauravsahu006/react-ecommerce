import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import emailjs from "@emailjs/browser";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", address: "", pincode: "", payment: "Cash on Delivery", });

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value, }); };

  const placeOrder = async (e) => {
    e.preventDefault();

    if ( !form.name || !form.email || !form.phone || !form.city || !form.address || !form.pincode ) {
      alert("Please fill all fields!");
      return;
    }

    const templateParams = { name: form.name, email: form.email, phone: form.phone, city: form.city, address: form.address, pincode: form.pincode, total: totalPrice, };

    try {
      await emailjs.send(
        "service_ljm33ze",      // Service ID
        "template_sj8ngys",     // Template ID
        templateParams,
        "sk_0Nz3mGEPsprbHu"     // Public Key
      );

      alert("Order Placed Successfully!");

      clearCart();

      navigate("/success");

    } catch (error) {
      console.error(error);
      alert("Failed to send email!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-5">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-10"> Checkout </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Shipping Form */}

          <form onSubmit={placeOrder} className="lg:col-span-2 bg-gray-900 rounded-2xl border border-gray-800 p-8" >
            <h2 className="text-2xl font-bold text-white mb-6"> Shipping Details </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500" />

              <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500" />

              <input type="text" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500" />

              <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500" />

              <input type="text" name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500" />

              <select name="payment" value={form.payment} onChange={handleChange} className="bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500">
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>

            </div>

            <textarea name="address" rows="5" placeholder="Full Address" value={form.address} onChange={handleChange} className="w-full mt-5 bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700 focus:border-orange-500"
            ></textarea>

            <button type="submit" className="w-full mt-8 bg-orange-600 hover:bg-orange-700 py-4 rounded-xl text-white font-bold text-lg transition duration-300"> Place Order </button>

          </form>

          {/* Order Summary */}

          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 h-fit sticky top-28">

            <h2 className="text-2xl font-bold text-white mb-6"> Order Summary </h2>

            {cart.length === 0
              ? (<p className="text-gray-400"> No items in cart. </p>)
              : (cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-white font-medium"> {item.name} </p>
                    <p className="text-gray-400 text-sm"> Qty : {item.quantity} </p>
                  </div>

                  <p className="text-orange-400 font-bold"> ₹{(item.price * item.quantity).toLocaleString()} </p>
                </div>
              ))
              )}

            <hr className="border-gray-700 my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span className="text-white"> Total </span>

              <span className="text-orange-500"> ₹{totalPrice.toLocaleString()} </span>
            </div>

            <Link to="/cart">
              <button className="w-full mt-6 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-3 rounded-xl font-bold transition"> Back to Cart </button>
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Checkout;