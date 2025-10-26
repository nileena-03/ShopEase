import React, { createContext, useState, useContext } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isCartOpen, setCartOpen] = useState(false);
  const [productModal, setProductModal] = useState({ open: false, product: null });

  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const openModal = (product) => setProductModal({ open: true, product });
  const closeModal = () => setProductModal({ open: false, product: null });

  return (
    <UIContext.Provider value={{
      isCartOpen, openCart, closeCart,
      productModal, openModal, closeModal
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
