import React from "react";
import { motion } from "framer-motion";
import { useUI } from "../context/UIContext";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import toast from "react-hot-toast";

export default function ProductModal(){
  const { productModal, closeModal } = useUI();
  const product = productModal.product;
  const dispatch = useDispatch();

  if (!productModal.open) return null;

  const add = () => {
    dispatch(addToCart({ id: product.id, title: product.title, price: product.price, image: product.img, qty: 1 }));
    toast.success(`${product.title} added to cart`);
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 max-w-3xl w-full bg-white rounded-xl p-6 shadow-lg">
        <div className="flex gap-6">
          <img src={product.img} className="w-1/2 object-contain" />
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{product.title}</h2>
            <p className="mt-3 text-slate-600">{product.desc}</p>
            <div className="mt-4">
              <div className="text-2xl font-bold text-pink-600">₹{product.price}</div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={add} className="px-4 py-2 bg-pink-600 text-white rounded-lg">Add to Cart</button>
              <button onClick={closeModal} className="px-4 py-2 border rounded-lg">Close</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
