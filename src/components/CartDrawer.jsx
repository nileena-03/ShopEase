import React from "react";
import { useUI } from "../context/UIContext";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, removeFromCart, increaseQty, decreaseQty, selectCartTotal, clearCart } from "../redux/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function CartDrawer(){
  const { isCartOpen, closeCart } = useUI();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  return (
    <div>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30" onClick={closeCart} />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} className="absolute right-0 top-0 h-full w-full md:w-96 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Your Cart</h3>
              <button onClick={closeCart} className="px-3 py-1">✕</button>
            </div>

            <div className="mt-6 space-y-4 overflow-y-auto h-[60vh] pr-2">
              {items.length === 0 && <div className="text-slate-500">Cart is empty. <Link to="/shop" onClick={closeCart} className="text-pink-600">Shop now</Link></div>}
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-3 border rounded-lg p-3">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                  <div className="flex-1">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-slate-500">₹{item.price}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => dispatch(decreaseQty(item.id))} className="px-2 border rounded">-</button>
                      <div className="px-3">{item.qty}</div>
                      <button onClick={() => dispatch(increaseQty(item.id))} className="px-2 border rounded">+</button>
                      <button onClick={() => { dispatch(removeFromCart(item.id)); toast.success("Removed"); }} className="ml-auto text-sm text-red-600">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="text-lg font-medium">Subtotal</div>
                <div className="text-lg font-bold">₹{total}</div>
              </div>
              <div className="mt-4 flex gap-3">
                <button onClick={handleCheckout} disabled={items.length===0} className="flex-1 px-4 py-2 bg-pink-600 text-white rounded-lg disabled:opacity-50">Checkout</button>
                <button onClick={() => { dispatch(clearCart()); toast("Cart cleared"); }} className="px-4 py-2 border rounded-lg">Clear</button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </div>
  );
}
