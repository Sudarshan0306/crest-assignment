import { NavLink, useNavigate, Link } from "react-router-dom";
import { logout } from "../redux/authSlice";
import { useDispatch, useSelector } from "react-redux";
const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };
  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section: Navigation Links */}
          <div className="flex space-x-6 items-center">
            <NavLink
              to="/"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              About
            </NavLink>

            {/* Features Dropdown */}
            <div className="group relative">
              <button className="text-gray-700 hover:text-purple-700 font-medium">
                Features ▾
              </button>
              <div className="absolute hidden group-hover:block bg-white border rounded-md shadow-md mt-2 z-10 min-w-[150px]">
                <NavLink
                  to="features/feature1"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Feature 1
                </NavLink>
                <NavLink
                  to="features/feature2"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Feature 2
                </NavLink>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="group relative">
              <button className="text-gray-700 hover:text-purple-700 font-medium">
                Resources ▾
              </button>
              <div className="absolute hidden group-hover:block bg-white border rounded-md shadow-md mt-1 z-10 min-w-[150px]">
                <NavLink
                  to="resources/blog"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Blog
                </NavLink>
                <NavLink
                  to="resources/guides"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Guides
                </NavLink>
              </div>
            </div>

            <NavLink
              to="ship-tips"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              Ship Tips
            </NavLink>
            <NavLink
              to="how-it-works"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              How It Works
            </NavLink>
            <NavLink
              to="contact"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              Contact Us
            </NavLink>
            <NavLink
              to="quick-quote"
              className="text-gray-700 hover:text-purple-700 font-medium"
            >
              Quick Quote
            </NavLink>
          </div>

          {!user ? (
            <div className="flex items-center gap-3 text-white ">
              <NavLink
                to="/signup"
                className="bg-purple-700 hover:bg-purple-800 text-white px-5 py-2 rounded-full font-semibold transition"
              >
                Sign Up
              </NavLink>
              <NavLink
                to="/login"
                className="bg-purple-700 hover:bg-purple-800 text-white px-5 py-2 rounded-full font-semibold transition"
              >
                Login
              </NavLink>
            </div>
          ) : (
            <>
              {user.role === "admin" && (
                <Link to="/users" className="hover:underline">
                  Users
                </Link>
              )}
              {user.role === "user" && (
                <Link to="/profile" className="hover:underline">
                  Profile
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
    // <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
    //   <img
    //     onClick={() => navigate("/")}
    //     className="w-44 cursor-pointer"
    //     src=""
    //     alt=""
    //   />
    //   <ul className="hidden md:flex items-start gap-5 font-medium">
    //     <NavLink to="/">
    //       <li className="py-1">About</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/features">
    //       <li className="py-1">Features</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/resources">
    //       <li className="py-1">Resources</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/ship-tips">
    //       <li className="py-1">Ship Tips</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/how-it-works">
    //       <li className="py-1">How it works</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/contact">
    //       <li className="py-1">Contact Us</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //     <NavLink to="/quick-guide">
    //       <li className="py-1">Quick Guide</li>
    //       <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
    //     </NavLink>
    //   </ul>
    //   {!user ? (
    //     <div className="flex items-center gap-3">
    //       <NavLink to="/signup">
    //         <button className="bg-primary text-white px-4 py-2 rounded-md">
    //           Sign Up
    //         </button>
    //       </NavLink>
    //       <NavLink to="/login">
    //         <button className="bg-secondary text-white px-4 py-2 rounded-md">
    //           Login
    //         </button>
    //       </NavLink>
    //     </div>
    //   ) : (
    //     <>
    //       {user.role === "admin" && (
    //         <Link to="/users" className="hover:underline">
    //           Users
    //         </Link>
    //       )}
    //       {user.role === "user" && (
    //         <Link to="/profile" className="hover:underline">
    //           Profile
    //         </Link>
    //       )}
    //       <button
    //         onClick={handleLogout}
    //         className="bg-white text-blue-600 px-3 py-1 rounded"
    //       >
    //         Logout
    //       </button>
    //     </>
    //   )}
    // </div>
  );
};

export default Navbar;
