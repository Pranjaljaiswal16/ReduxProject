import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

const Home = lazy(() => import("../pages/Home"));
const Products = lazy(() => import("../pages/Products"));
const Login_Page = lazy(() => import("../pages/Login_Page"));
const Register = lazy(() => import("../pages/Register"));
const CreateProducts = lazy(() => import("../pages/CreateProducts"));
const Cart = lazy(() => import("../pages/Cart"));
const AuthWrapper = lazy(() => import("./AuthWrapper"));
// import UnAuthWrapper from "./UnAuthWrapper";
const UnAuthWrapper = lazy(() => import("./UnAuthWrapper"));
const PageNotFound = lazy(() => import("../pages/PageNotFound"));
const Products_Details = lazy(() => import("../pages/Products_Details"));
const Profile = lazy(() => import("../pages/Profile"));

const Mainroutes = () => {
  const { users } = useSelector((state) => state.userReducer);

  return (
    <Routes>
      <Route path="/" element={users ? <Products /> : <Home />} />

      <Route path="/login_page" element={<Login_Page />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/profile"
        element={
          <AuthWrapper>
            <Profile />
          </AuthWrapper>
        }
      />
      <Route
        path="/productsdetails/:id"
        element={
          <AuthWrapper>
            <Products_Details />
          </AuthWrapper>
        }
      />
      <Route
        path="/createproducts"
        element={
          <AuthWrapper>
            <CreateProducts />
          </AuthWrapper>
        }
      />

      <Route
        path="/cart"
        element={
          <AuthWrapper>
            <Cart />
          </AuthWrapper>
        }
      />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Mainroutes;
