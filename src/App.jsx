import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CheckoutPage from "./components/CheckoutPage";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import { useUI } from "./context/UIContext";

export default function App(){
  const { productModal } = useUI();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartDrawer />
      {productModal.open && <ProductModal />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
