import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toggleWishlist, selectWishlist } from "../redux/wishlistSlice";
import { useUI } from "../context/UIContext";
import toast from "react-hot-toast";

export default function ProductCard({ product }){
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);
  const isWish = wishlist.find(i => i.id === product.id);
  const { openModal } = useUI();

  const handleAdd = () => {
    dispatch(addToCart({ id: product.id, title: product.title, price: product.price, image: product.img, qty: 1 }));
    toast.success(`${product.title} added to cart`);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast(`${isWish ? 'Removed from' : 'Added to'} wishlist`);
  };

  return (
    <div className="bg-white rounded-xl p-4 card hover:shadow-lg transition transform hover:-translate-y-1">
      <div className="relative cursor-pointer" onClick={() => openModal(product)}>
        {product.sale && <span className="badge absolute left-2 top-2">SALE</span>}
        <button onClick={handleWishlist} className="absolute right-2 top-2 p-1 rounded-full bg-white shadow-sm">
          <span className={`text-xl ${isWish ? "text-pink-600" : "text-slate-400"}`}>
            {isWish ? "♥" : "♡"}
          </span>
        </button>

        <img src={product.img} alt={product.title} className="w-full h-52 object-contain" />
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">{product.title}</h3>
        <p className="text-sm text-slate-500 mt-2">{product.desc}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-bold">₹{product.price}</div>
          {product.oldPrice && <div className="text-sm line-through text-slate-400">₹{product.oldPrice}</div>}
        </div>
        <button onClick={handleAdd} className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:scale-105 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
