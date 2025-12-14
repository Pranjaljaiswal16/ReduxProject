import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link, useNavigate } from "react-router-dom";
import { asyncuserRegister } from "../Store/Actions/usersActions";
import { useDispatch } from "react-redux";

const Register = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const RegisterHandler = (user) => {
    user.id = nanoid();
    user.isAdmin = true;
    user.cart = [];
    dispatch(asyncuserRegister(user));
    navigate("/login_page");
  };

  return (
    <>
      <form
        className="flex flex-col justify-center items-center  "
        onSubmit={handleSubmit(RegisterHandler)}
      >
        <input
          {...register("username")}
          type="text"
          placeholder="Enter User Name"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <input
          {...register("email")}
          type="email"
          placeholder="Enter User Email"
          className="mb-4 p-2 outline-0 border-2 text-xl w-1/4 "
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Enter User Password"
          className="mb-4 p-2 outline-0 border-2 text-xl w-1/4"
        />

        <button className="bg-blue-700 text-white cursor-pointer px-2 py-3 rounded my-3 w-1/4">
          Register Form
        </button>

        <p>
          Already Have an Account
          <Link
            to={"/login_page"}
            className="text-center my-5 text-blue-600 ml-1.5"
          >
            Login
          </Link>
        </p>
      </form>
    </>
  );
};

export default Register;
