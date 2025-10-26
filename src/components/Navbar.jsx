import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react"; // if you use lucide or any icon lib, else use emoji
import { useSelector } from "react-redux";
import { selectCartItems } from "../redux/cartSlice";
import { useUI } from "../context/UIContext";

export default function Navbar() {
  const cartItems = useSelector(selectCartItems);
  const { openCart } = useUI();

  const totalQty = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="bg-rose-50 border-b border-rose-100 sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-3xl font-extrabold text-pink-600">E-Cart</Link>

        <nav className="hidden md:flex gap-8 items-center">
          <NavLink to="/" className={({isActive}) => isActive ? "text-slate-900 font-semibold" : "text-slate-600"}>
            Home
          </NavLink>
          <NavLink to="/shop" className={({isActive}) => isActive ? "text-slate-900 font-semibold" : "text-slate-600"}>
            Shop
          </NavLink>
          <NavLink to="/about" className="text-slate-600">About</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={openCart} className="relative p-2 rounded-md hover:bg-rose-100">
            <ShoppingCart size={22} className="text-pink-600" />
            {totalQty > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs bg-pink-600 text-white rounded-full">
                {totalQty}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
