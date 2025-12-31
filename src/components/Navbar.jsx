import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <ShieldCheck size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight">
            Verified<span className="text-blue-600">Pay</span>
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition">
            How it works
          </Link>
          <Link to="/login" className="hover:text-blue-600 transition">
            For Merchants
          </Link>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-gray-600">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
