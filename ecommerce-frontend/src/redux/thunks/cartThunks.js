import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../slices/cartSlice";

// Add Item to Cart
export const addItemToCart = (product) => (dispatch) => {
  dispatch(addToCart(product));
};

// Remove Item from Cart
export const removeItemFromCart = (productId) => (dispatch) => {
  dispatch(removeFromCart(productId));
};

// Increase Quantity
export const incrementCartItem = (productId) => (dispatch) => {
  dispatch(increaseQuantity(productId));
};

// Decrease Quantity
export const decrementCartItem = (productId) => (dispatch) => {
  dispatch(decreaseQuantity(productId));
};

// Clear Entire Cart
export const clearUserCart = () => (dispatch) => {
  dispatch(clearCart());
};