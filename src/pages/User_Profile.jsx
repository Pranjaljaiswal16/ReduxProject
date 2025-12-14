import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  asyncDeleteuser,
  asyncLogoutuser,
  asynUpdateuser,
} from "../store/actions/userActions";

const User_Profile = () => {
  const { users } = useSelector((state) => state.userReducer);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
    },
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const UpdateuserHandler = (user) => {
    dispatch(asynUpdateuser(users.id, user));
  };

  const DeleteuserHandler = () => {
    dispatch(asyncDeleteuser(users.id));
    navigate("/login");
  };

  const LogoutuserHandler = () => {
    dispatch(asyncLogoutuser());
    // navigate("/login");
  };

  return users ? (
    <>
      <h1 className="text-4xl font-thin text-gray-600">{users.email}</h1>
      <h3 className="text-4xl font-thin text-gray-600 mt-2">
        {users.username}
      </h3>

      <hr className="my-6" />
      <form
        className="flex
              flex-col justify-center items-center w-full"
        onClick={handleSubmit(UpdateuserHandler)}
      >
        <input
          {...register("username")}
          type="text"
          placeholder="Enter Please User Name"
          className="outline-0 border-b p-2 w-1/4"
        />
        <br />
        <input
          {...register("email")}
          type="email"
          placeholder="Enter Please Email"
          className="outline-0 border-b p-2 w-1/4"
        />
        <br />
        <input
          {...register("password")}
          type="password"
          placeholder="Enter Please Password"
          className="outline-0 border-b p-2 w-1/4"
        />

        <br />

        <button className="bg-blue-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5 mb-5">
          Update User
        </button>

        <button
          type="button"
          className="bg-red-900 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5 mb-5"
          onClick={LogoutuserHandler}
        >
          LogOut
        </button>

        <button
          type="button"
          className="bg-red-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5 mb-5"
          onClick={DeleteuserHandler}
        >
          Delete User
        </button>
      </form>
    </>
  ) : (
    "Loading..."
  );
};

export default User_Profile;
