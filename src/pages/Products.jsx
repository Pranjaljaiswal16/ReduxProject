import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncUpdateUser } from "../Store/Actions/usersActions";
import { Suspense, useEffect, useState } from "react";
import axios from "../api/apiconfig";
import InfiniteScroll from "react-infinite-scroll-component";

const Products = () => {
  const dispatch = useDispatch();

  const { users } = useSelector((state) => state.userReducer);
  // const { products } = useSelector((state) => state.productReducer);
  const [products, setproducts] = useState([]);
  const [hasMore, sethasMore] = useState(true);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        `/products?_limit=8&_start=${products.length}`
      );

      if (data.length == 0) {
        sethasMore(false);
      } else {
        sethasMore(true);
        setproducts([...products, ...data]);
      }
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const AddtoCartHandler = (product) => {
    const copyuser = { ...users, cart: [...users.cart] };
    // Copy product Users ka Data Copy kiye hai

    const x = copyuser.cart.findIndex((c) => c?.product?.id == product.id);
    // Copyuser mei data hai bhi ki nhi hai to data do nhi to -1 do

    if (x == -1) {
      copyuser.cart.push({ product, quantity: 1 });
      // agar copyuser mei data nhi hua do dal do data
    } else {
      copyuser.cart[x] = {
        product,
        quantity: copyuser.cart[x].quantity + 1,

        // Agar Data Hua to TO add +1 Kr do Data..
      };
    }
    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const renderproduct = products?.map((product) => {
    return (
      <div key={product.id} className="w-[23%] h-[50%] mr-3 mb-3 border shadow">
        <img src={product.image} className=" w-full h-[50%] object-cover" />
        <h1>{product.title}</h1>
        <small>{product.description}</small>

        <div className="p-3 mt-3 flex justify-between items-center">
          <p>{product.price}</p>

          <button
            className="bg-gray-500 px-5 py-2 rounded cursor-pointer"
            onClick={() => AddtoCartHandler(product)}
          >
            Add to Cart
          </button>
        </div>

        <Link
          to={`/productsdetails/${product.id}`}
          className="text-red-400 cursor-pointer w-1/2 block text-center"
        >
          More Info
        </Link>
      </div>
    );
  });

  return (
    <>
      <InfiniteScroll
        dataLength={products.length}
        next={fetchProducts}
        hasMore={hasMore}
        loader={<h4>Loading...</h4>}
        endMessage={
          <p style={{ textAlign: "center" }}>
            <b>Yay! You have seen it all</b>
          </p>
        }
      >
        <div className="flex flex-wrap overflow-auto">
          <Suspense
            fallback={
              <h1 className="text-center text-5xl text-yellow-500">
                LOADING...
              </h1>
            }
          >
            {renderproduct}
          </Suspense>
        </div>
      </InfiniteScroll>
    </>
  );
};

export default Products;
