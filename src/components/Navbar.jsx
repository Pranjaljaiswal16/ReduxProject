import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const user = useSelector((state) => state.userReducer.users);
  // console.log(user);

  return (
    <>
      <nav className="flex justify-center items-center p-4 bg-gray-950 gap-5 mb-10">
        <NavLink to={"/"} className={() => {}}>
          Home
        </NavLink>

        {/* <NavLink to={"/products"} className={() => {}}>
          Products
        </NavLink> */}

        {user ? (
          <>
            {user && user?.isAdmin && (
              <NavLink to={"/createproducts"} className={() => {}}>
                Create-Products
              </NavLink>
            )}

            <NavLink to={"/profile"}>Profile</NavLink>
            <NavLink to={"/cart"}>Cart</NavLink>
          </>
        ) : (
          <>
            <NavLink to={"/login_page"} className={() => {}}>
              Login
            </NavLink>
          </>
        )}
      </nav>
    </>
  );
};

export default Navbar;
