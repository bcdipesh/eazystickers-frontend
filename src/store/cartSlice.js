import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: () => JSON.parse(localStorage.getItem("cart")) ?? [],
  reducers: {
    addToCart: (cart, action) => {
      const { product, quantity } = action.payload;
      const existingProduct = cart.find(
        (item) => item.productId === product.productId,
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        cart.push({ ...product, quantity });
      }
    },
    removeFromCart: (cart, action) => {
      const { productId } = action.payload;
      return cart.filter((product) => product.productId !== productId);
    },
    clearCart: () => [],
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

export const getProductsInCart = (state) => state.cart;

export const getTotalProductsQuantity = (state) =>
  Array.isArray(state.cart)
    ? state.cart.reduce((acc, product) => acc + product.quantity, 0)
    : 0;

export const getCartTotalPrice = (state) =>
  Array.isArray(state.cart)
    ? state.cart.reduce(
        (acc, product) => acc + product.quantity * product.price,
        0,
      )
    : 0;
