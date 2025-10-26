import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart, clearCart } from "../redux/cartSlice";

export default function Cart({ onClose }) {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose}></div>

      <div className="ml-auto w-full sm:w-96 bg-white h-full shadow-2xl p-6 overflow-auto animate-slide-in">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-2xl font-semibold text-gray-900">Your Cart</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-sm font-medium">
            ✕
          </button>
        </div>

        <div className="mt-5">
          {items.length === 0 ? (
            <div className="text-center py-20 text-gray-500">🛍️ Your cart is empty.</div>
          ) : (
            <>
              <ul className="space-y-5">
                {items.map((it) => (
                  <li key={it.id} className="flex items-center gap-3 border rounded-lg p-3 shadow-sm">
                    <img
                      src={it.image}
                      alt={it.title}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-semibold text-gray-900">{it.title}</h4>
                        <button
                          onClick={() => dispatch(removeFromCart(it.id))}
                          className="text-xs text-pink-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-sm text-gray-600">₹{it.price} each</p>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => dispatch(decreaseQty(it.id))}
                          className="px-2 py-1 border rounded-md hover:bg-gray-100"
                        >
                          −
                        </button>
                        <div className="px-3 py-1 border rounded-md bg-gray-50 font-medium">
                          {it.quantity}
                        </div>
                        <button
                          onClick={() => dispatch(increaseQty(it.id))}
                          className="px-2 py-1 border rounded-md hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t pt-4">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-pink-600">₹{totalAmount}</span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    onClick={() => alert("Proceeding to checkout (demo)")}
                    className="flex-1 bg-pink-600 text-white py-2 rounded-md hover:bg-pink-700 shadow-md"
                  >
                    Checkout
                  </button>
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="px-3 py-2 border rounded-md text-gray-600 hover:bg-gray-50"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
