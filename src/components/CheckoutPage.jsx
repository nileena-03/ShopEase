import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, selectCartTotal, removeFromCart, increaseQty, decreaseQty, clearCart } from "../redux/cartSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function CheckoutPage(){
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <Link to="/shop" className="mt-6 inline-block px-4 py-2 bg-pink-600 text-white rounded">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-14">
      <h2 className="text-3xl font-bold">Checkout</h2>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {items.map(i => (
            <div key={i.id} className="flex items-center gap-4 border rounded-lg p-4">
              <img src={i.image} className="w-20 h-20 object-contain" />
              <div className="flex-1">
                <div className="font-medium">{i.title}</div>
                <div className="text-slate-600">₹{i.price}</div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => dispatch(decreaseQty(i.id))} className="px-2 border rounded">-</button>
                  <div>{i.qty}</div>
                  <button onClick={() => dispatch(increaseQty(i.id))} className="px-2 border rounded">+</button>
                  <button onClick={() => { dispatch(removeFromCart(i.id)); toast("Removed"); }} className="ml-auto text-red-600">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold">Order Summary</h3>
          <div className="mt-4 flex justify-between">
            <span>Subtotal</span>
            <span className="font-bold">₹{total}</span>
          </div>
          <div className="mt-6">
            <button onClick={() => { toast.success("Order placed (demo)"); dispatch(clearCart()); }} className="w-full px-4 py-2 bg-pink-600 text-white rounded">Place Order</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
