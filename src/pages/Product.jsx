import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asynUpdateuser } from "../store/actions/userActions";

const Product = () => {
  const dispatch = useDispatch();

  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const AddtoCartHandler = (product) => {
    // const copyuser = { ...users, cart: [...users.cart] };
    const copyuser = { ...users, cart: [...(users.cart || [])] };
    const x = copyuser.cart.findIndex((c) => c?.product?.id == product.id);

    if (x == -1) {
      copyuser.cart.push({ product, quantity: 1 });
    } else {
      copyuser.cart[x] = {
        product,
        quantity: copyuser.cart[x].quantity + 1,
      };
    }

    dispatch(asynUpdateuser(copyuser.id, copyuser));
  };

  const renderproduct = products.map((product) => {
    return (
      <div key={product.id} className="w-[23%] mr-3 mb-3 border shadow">
        <img src={product.image} className="w-full object-cover" />
        <h1>{product.title}</h1>
        <small>{product.description.slice(0, 100)}...More</small>

        <div className="flex justify-between items-center p-3 mt-3">
          <p>{product.price}</p>
          <button
            className="bg-gray-500 px-5 py-2 rounded cursor-pointer"
            onClick={() => AddtoCartHandler(product)}
          >
            Add to Cart
          </button>
        </div>

        <Link
          to={`/product_details/${product.id}`}
          className="text-red-400 cursor-pointer w-1/2 block text-center"
        >
          More Info
        </Link>
      </div>
    );
  });

  return products.length > 0 ? (
    <div className="overflow-auto flex flex-wrap">{renderproduct}</div>
  ) : (
    "Loading"
  );
};

export default Product;
