import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    product: null,
    loading: false,
    error: null,
  },

  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true;
    },

    fetchProductsSuccess: (
      state,
      action
    ) => {
      state.loading = false;
      state.products = action.payload;
    },

    fetchProductsFailure: (
      state,
      action
    ) => {
      state.loading = false;
      state.error = action.payload;
    },

    fetchProductSuccess: (
      state,
      action
    ) => {
      state.product = action.payload;
    },
  },
});

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchProductSuccess,
} = productSlice.actions;

export default productSlice.reducer;