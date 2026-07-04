import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";
import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <App />

      <Toaster position="top-right" reverseOrder={false} toastOptions={{ duration: 2000, style: { background: "#111827", color: "#fff", border: "1px solid #f97316", }, }}/>
      
    </CartProvider>
  </React.StrictMode>
);