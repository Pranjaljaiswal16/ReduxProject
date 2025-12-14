import Mainroutes from "./routes/Mainroutes";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asynccurrentuser } from "./Store/Actions/usersActions";
import { asyncloadproducts } from "./Store/Actions/productsActions";

const App = () => {
  const dispatch = useDispatch();

  const { users } = useSelector((state) => state.userReducer);
  const { products } = useSelector((state) => state.productReducer);

  useEffect(() => {
    !users && dispatch(asynccurrentuser());
  }, [users]);

  useEffect(() => {
    products.length == 0 && dispatch(asyncloadproducts());
  }, [products]);

  // useEffect(() => {
  //   dispatch(asyncloadproducts());
  // });

  return (
    <>
      <div className="bg-gray-900 h-screen text-white overflow-auto">
        <Navbar />
        <Mainroutes />
      </div>
    </>
  );
};

export default App;
