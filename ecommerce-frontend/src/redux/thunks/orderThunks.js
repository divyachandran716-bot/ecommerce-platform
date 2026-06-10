// import API from "../../api/axiosInstance";

// import {
//   fetchProductsStart,
//   fetchProductsSuccess,
//   fetchProductsFailure,
//   fetchProductSuccess,
// } from "../slices/productSlice";

// export const getProducts =
//   () => async (dispatch) => {
//     try {
//       dispatch(
//         fetchProductsStart()
//       );

//       const { data } =
//         await API.get(
//           "/products"
//         );

//       dispatch(
//         fetchProductsSuccess(
//           data
//         )
//       );
//     } catch (error) {
//       dispatch(
//         fetchProductsFailure(
//           error.message
//         )
//       );
//     }
//   };

// export const getProduct =
//   (id) => async (dispatch) => {
//     try {
//       const { data } =
//         await API.get(
//           `/products/${id}`
//         );

//       dispatch(
//         fetchProductSuccess(
//           data
//         )
//       );
//     } catch (error) {
//       console.log(error);
//     }
//   };

import API from "../../api/axiosInstance";

import {
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersFailure,
} from "../slices/orderSlice";

// Get all orders of the logged-in user
export const getOrders = () => async (dispatch) => {
  try {
    dispatch(fetchOrdersStart());

    const { data } = await API.get("/orders");

    dispatch(fetchOrdersSuccess(data));
  } catch (error) {
    dispatch(
      fetchOrdersFailure(
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch orders"
      )
    );
  }
};

// Place a new order
export const createOrder = (orderData) => async (dispatch) => {
  try {
    await API.post("/orders", orderData);

    // Refresh orders after creating a new order
    dispatch(getOrders());
  } catch (error) {
    dispatch(
      fetchOrdersFailure(
        error.response?.data?.message ||
        error.message ||
        "Failed to place order"
      )
    );
  }
};