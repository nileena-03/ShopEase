import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-rose-100 to-slate-100">
      <div className="container mx-auto px-6 py-58">
        <div className="max-w-4xl text-center mx-auto">
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-extrabold text-slate-900 drop-shadow-sm leading-tight"
          >
            Shop the Latest Essentials
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-slate-600 text-lg md:text-xl"
          >
            Curated products for everyday life — quality, comfort, and style. Free shipping on orders over ₹1999.
          </motion.p>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8"
          >
            <Link
              to="/shop"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-rose-600 text-white font-medium shadow hover:scale-105 transition-transform"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
