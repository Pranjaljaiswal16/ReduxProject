import axios from "../../api/apiconfig";
import { loadproduct } from "../reducers/productSlice";

export const asyncLoadingProduct = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get("/products");
    dispatch(loadproduct(data));
  } catch (error) {
    console.log(error);
  }
};

export const asyncCreateProduct = (product) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/products", product);
    dispatch(asyncLoadingProduct());

    console.log(res);
  } catch (error) {
    console.log(error);
  }
};

export const asyncUpdateproduct =
  (id, product) => async (dispatch, getState) => {
    try {
      await axios.patch("/products/" + id, product);
      dispatch(asyncLoadingProduct());
    } catch (error) {
      console.log(error);
    }
  };

export const asyncdeleteproduct = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/products/" + id);
    dispatch(asyncLoadingProduct());
  } catch (error) {
    console.log(error);
  }
};
