import axios from "../../api/apiconfig";
import { loadProduct } from "../../Store/Reducers/productsSlice";

export const asyncloadproducts = () => async (dispatch, getState) => {
  try {
    const { data } = await axios.get("/products");
    dispatch(loadProduct(data));
  } catch (error) {
    console.log("error");
  }
};

export const asynccreateproducts = (product) => async (dispatch, getState) => {
  try {
    await axios.post("/products", product);
    dispatch(asyncloadproducts());
  } catch (error) {
    console.log("error");
  }
};

// Product-Details:-

export const asyncUpdateProduct =
  (id, product) => async (dispatch, getState) => {
    try {
      await axios.patch("/products/" + id, product);

      dispatch(asyncloadproducts());
    } catch (error) {
      console.log("error");
    }
  };

export const asyncDeleteProduct = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/products/" + id);
    dispatch(asyncloadproducts());
  } catch (error) {
    console.log("error");
  }
};
