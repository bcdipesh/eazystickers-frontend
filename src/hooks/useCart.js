import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export function useCart() {
  const {
    cart,
    handleAddToCart,
    handleRemoveFromCart,
    handleClearCart,
    totalQuantity,
    totalPrice,
  } = useContext(CartContext);
  return {
    cart,
    handleAddToCart,
    handleRemoveFromCart,
    handleClearCart,
    totalQuantity,
    totalPrice,
  };
}
