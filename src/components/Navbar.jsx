import React from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const {cartCount} = useCart()
  const activeStyle = ({ isActive }) =>
    isActive
      ? "text-indigo-400 font-bold transition-all duration-200 border-b-2 border-indigo-500 pb-1"
      : "text-slate-300 hover:text-white font-medium transition-all duration-200 pb-1";

  return (
    <div className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-sm">
      <nav className="max-w-7xl mx-auto flex justify-between items-center h-20 px-4 sm:px-6 lg:px-8 text-white">
        {/* 1. Logo Section */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-1 cursor-pointer select-none group"
        >
          <span className="text-2xl font-black tracking-wider text-indigo-500 group-hover:text-indigo-400 transition-colors">
            Digi
          </span>
          <span className="text-2xl font-black tracking-wider text-violet-500 group-hover:text-violet-400 transition-colors">
            Shop
          </span>
        </div>

        {/* 2. Middle Links (Navigation) */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/products" className={activeStyle}>
            Products
          </NavLink>
        </div>
        <div className="flex items-center gap-6">
          <NavLink
            to="/cart"
            className="relative p-2 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 rounded-xl transition-all duration-200 group"
          >
            <MdOutlineShoppingCart
              size={24}
              className="group-hover:scale-105 transition-transform"
            />
           {cartCount && (
             <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
           )}
          </NavLink>

          <span className="h-6 w-[1px] bg-slate-500 hidden sm:inline-block"></span>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <NavLink
              to="/login"
              className="hidden sm:inline-block text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition duration-200"
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
