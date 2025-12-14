import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  asyncdeleteuser,
  asynclogoutuser,
  asyncUpdateUser,
} from "../Store/Actions/usersActions";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const users = useSelector((state) => state.userReducer.users);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Update User

  const UpdateUserHandler = (user) => {
    dispatch(asyncUpdateUser(users.id, user));
  };

  // Delete User
  const deleteHandler = () => {
    dispatch(asyncdeleteuser(users.id));
    navigate("/login_page");
  };
  //  Logout User

  const LogoutHandler = () => {
    dispatch(asynclogoutuser());
    navigate("/login_page");
  };

  return users ? (
    <>
      <div>
        <h1 className="font-thin text-5xl my-5 text-gray-600">
          {users.username}
        </h1>
        <p className="font-thin text-5xl my-5 text-gray-600">{users.email}</p>
      </div>

      <hr className="my-10" />

      <form
        className="flex flex-col justify-center items-center w-full"
        onSubmit={handleSubmit(UpdateUserHandler)}
      >
        <input
          {...register("username")}
          type="text"
          placeholder="Enter Your User Name"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />
        <input
          {...register("email")}
          type="email"
          placeholder="Enter Your Email Id"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />
        <input
          {...register("password")}
          type="password"
          placeholder="Enter Your Password"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <button className="bg-gray-950 px-6 py-2 rounded my-5">
          Update User
        </button>

        <button
          type="button"
          className="bg-red-700 px-6 py-2 rounded cursor-pointer"
          onClick={deleteHandler}
        >
          Delete User
        </button>

        <button
          type="button"
          className="bg-red-500 px-6 py-2 rounded cursor-pointer my-5"
          onClick={LogoutHandler}
        >
          LogOut User
        </button>
      </form>
    </>
  ) : (
    "Loading..."
  );
};

export default Profile;
