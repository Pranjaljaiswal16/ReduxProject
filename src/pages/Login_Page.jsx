import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncloginuser } from "../Store/Actions/usersActions";

const Login_Page = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const LoginHandler = (user) => {
    dispatch(asyncloginuser(user));
    navigate("/");
  };

  return (
    <>
      <form
        className="flex flex-col justify-center items-center w-full"
        onSubmit={handleSubmit(LoginHandler)}
      >
        <input
          {...register("email")}
          type="email"
          placeholder="Enter Please Email Id"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Enter Please Password"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <button className="bg-blue-700 text-white cursor-pointer px-2 py-3 rounded my-3 w-1/4">
          Login
        </button>

        <p className="text-center">
          Don't Have an Account
          <Link
            to={"/register"}
            className="text-center my-5 text-blue-600 ml-1.5"
          >
            Register
          </Link>
        </p>
      </form>
    </>
  );
};

export default Login_Page;
