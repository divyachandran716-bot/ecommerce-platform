import API from "../../api/axiosInstance";

import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchProductSuccess,
} from "../slices/productSlice";

export const getProducts =
  () => async (dispatch) => {
    try {
      dispatch(
        fetchProductsStart()
      );

      const { data } =
        await API.get(
          "/products"
        );

      dispatch(
        fetchProductsSuccess(
          data
        )
      );
    } catch (error) {
      dispatch(
        fetchProductsFailure(
          error.message
        )
      );
    }
  };

export const getProduct =
  (id) => async (dispatch) => {
    try {
      const { data } =
        await API.get(
          `/products/${id}`
        );

      dispatch(
        fetchProductSuccess(
          data
        )
      );
    } catch (error) {
      console.log(error);
    }
  };