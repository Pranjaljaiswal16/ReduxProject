import axios from "../../api/apiconfig";
import { loaduser, removeuser } from "../Reducers/usersSlice";

// Login pages
export const asynccurrentuser = () => async (dispatch, getState) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) dispatch(loaduser(user));
    else console.log("user not logged in!");
  } catch (error) {
    console.log("error");
  }
};

export const asynclogoutuser = () => async (dispatch, getState) => {
  try {
    localStorage.removeItem("");
    dispatch(removeuser());
  } catch (error) {
    console.log("error");
  }
};

export const asyncloginuser = (user) => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(
      `/users?email=${user.email}&password=${user.password}`
    );
    localStorage.setItem("user", JSON.stringify(data[0]));
    dispatch(asynccurrentuser());
  } catch (error) {
    console.log("error");
  }
};

export const asyncuserRegister = (user) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/users", user);
    console.log(res.data);
  } catch (error) {
    console.log("error");
  }
};

// Profile

export const asyncUpdateUser = (id, user) => async (dispatch, getState) => {
  const { data } = await axios.patch("/users/" + id, user);

  localStorage.setItem("user", JSON.stringify(data));
  dispatch(asynccurrentuser());
  try {
  } catch (error) {
    console.log(error);
  }
};

export const asyncdeleteuser = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/users/" + id);
    dispatch(asynclogoutuser());
  } catch (error) {
    console.log("error");
  }
};
