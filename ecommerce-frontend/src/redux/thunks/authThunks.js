import API from "../../api/axiosInstance";

import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../slices/authSlice";

export const loginUser =
  (credentials) =>
  async (dispatch) => {
    try {
      dispatch(loginStart());

      const { data } =
        await API.post(
          "/auth/login",
          credentials
        );

      dispatch(loginSuccess(data));
    } catch (error) {
      dispatch(
        loginFailure(
          error.response?.data
            ?.message ||
            "Login failed"
        )
      );
    }
  };