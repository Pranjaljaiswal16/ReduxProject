import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncLoginuser } from "../store/actions/userActions";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const LoginuserHandler = (user) => {
    dispatch(asyncLoginuser(user));
    navigate("/");
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(LoginuserHandler)}
        className="flex
       flex-col justify-center items-center w-full"
      >
        <input
          {...register("email")}
          type="email"
          placeholder="Enter User Email"
          className="outline-0 border-b p-2 w-1/4"
        />
        <br />
        <input
          {...register("password")}
          type="password"
          placeholder="Enter User Password"
          className="outline-0 border-b p-2 w-1/4"
        />
        <br />

        <button className="bg-blue-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4">
          User Login
        </button>

        <p className="mt-3 text-center">
          Dont't Have an Account
          <Link to="/register" className="text-blue-600 px-2">
            Register
          </Link>
        </p>
      </form>
    </>
  );
};

export default Login;
