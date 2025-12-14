import { useDispatch, useSelector } from "react-redux";
import { asyncUpdateUser } from "../Store/Actions/usersActions";

const Cart = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.userReducer);
  console.log(users);
  const { products } = useSelector((state) => state.productReducer);
  console.log(products);

  // Increase :-

  const IncreaseQuantityHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    copyuser.cart[index] = {
      ...copyuser.cart[index],
      quantity: copyuser.cart[index].quantity + 1,
    };

    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  // Decrease :-
  const DecreaseQuantityHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    if (users.cart[index].quantity > 0) {
      copyuser.cart[index] = {
        ...copyuser.cart[index],
        quantity: copyuser.cart[index].quantity - 1,
      };
    } else {
      copyuser.cart.splice(index, 1);
    }

    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const CartItem = users.cart.map((c, index) => (
    <li
      className="flex justify-between items-center bg-gray-700 p-2 rounded m-10"
      key={c.product.id}
    >
      <img
        className="w-[7vmax] h-[7vmax] object-cover  rounded "
        src={c.product.image}
      />

      <span>{c.product.title}</span>
      <span> $ {c.product.price}</span>

      <p>
        <button
          onClick={() => DecreaseQuantityHandler(index, c)}
          className="text-xl cursor-pointer"
        >
          -
        </button>

        <span className="mx-3 p-2 rounded bg-gray-500 text-center">
          {c.quantity}
        </span>

        <button
          onClick={() => IncreaseQuantityHandler(index, c)}
          className="text-xl cursor-pointer"
        >
          +
        </button>
      </p>
    </li>
  ));

  return <div>{CartItem}</div>;
};

export default Cart;
