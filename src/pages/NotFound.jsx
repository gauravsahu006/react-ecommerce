import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6">
      <div className="text-center">

        <AlertTriangle size={90} className="text-orange-500 mx-auto mb-6" />

        <h1 className="text-7xl font-extrabold text-white"> 404 </h1>

        <h2 className="text-3xl font-bold text-orange-500 mt-4"> Page Not Found </h2>

        <p className="text-gray-400 mt-4 max-w-md mx-auto"> Sorry! The page you are looking for doesn't exist or has been moved. </p>

        <Link to="/" className="inline-flex items-center gap-2 mt-8 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-semibold transition"> <Home size={20} /> Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;