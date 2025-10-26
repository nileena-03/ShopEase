import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function ProductList(){
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" ? true : p.category === category;
    const matchesPrice = p.price <= maxPrice;
    return matchesQuery && matchesCategory && matchesPrice;
  });

  return (
    <section className="container mx-auto px-6 py-14">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold">Trending Products</h2>
        <p className="text-slate-500 mt-2">Discover top-selling products with exclusive discounts this week!</p>
      </div>

      <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search products..." className="flex-1 px-4 py-2 border rounded-lg" />
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="px-4 py-2 border rounded-lg">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">Max ₹</label>
          <input type="range" min="500" max="10000" step="100" value={maxPrice} onChange={(e)=>setMaxPrice(Number(e.target.value))}/>
          <span className="w-16 text-right font-semibold">₹{maxPrice}</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
