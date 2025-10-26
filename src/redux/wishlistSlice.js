import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [] // array of product ids (or full objects)
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist(state, action) {
      const prod = action.payload;
      const exists = state.items.find(i => i.id === prod.id);
      if (exists) state.items = state.items.filter(i => i.id !== prod.id);
      else state.items.push(prod);
    },
    removeWishlist(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    clearWishlist(state) {
      state.items = [];
    }
  }
});

export const { toggleWishlist, removeWishlist, clearWishlist } = wishlistSlice.actions;
export const selectWishlist = state => state.wishlist.items;
export default wishlistSlice.reducer;
