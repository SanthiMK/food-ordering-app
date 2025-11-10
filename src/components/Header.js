import { useEffect, useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router";
import { useContext } from "react";
import userContext from "../utils/userContext";
import { useSelector } from "react-redux";

export const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const userInfo = useContext(userContext);

  useEffect(() => {
    console.log("Header Mounted");
    const timeout = setTimeout(() => {
      console.log("Header Updated");
    }, 1000);
    return () => {
      clearTimeout(timeout);
      console.log("Header Unmounted");
    };
  }, [btnName]);

  const cartCount = useSelector((store) => store.cart.items.length);

  return (
    <div className="flex justify-between items-center border border-b border-gray-200 shadow-sm px-3 py-2 bg-white shrink-0">
      <div className="flex items-center">
        <img className="w-24 mr-5" src={LOGO_URL} alt="Logo"></img>
      </div>
      <div>
        <ul className="flex list-none m-0 p-0 items-center">
          <li className="px-4 py-2 mx-1 text-lg font-medium text-gray-800 cursor-pointer transition-colors duration-300 hover:text-green-400">
            <Link
              to="/"
              className="no-underline text-black hover:text-green-400"
            >
              Home
            </Link>
          </li>
          <li className="px-4 py-2 mx-1 text-lg font-medium text-gray-800 cursor-pointer transition-colors duration-300 hover:text-green-400">
            <Link
              to="/about"
              className="no-underline text-black hover:text-green-400"
            >
              About Us
            </Link>
          </li>
          <li className="px-4 py-2 mx-1 text-lg font-medium text-gray-800 cursor-pointer transition-colors duration-300 hover:text-green-400">
            <Link
              to="/contact"
              className="no-underline text-black hover:text-green-400"
            >
              Contact Us
            </Link>
          </li>
          <li className="px-4 py-2 mx-1 text-lg font-medium text-gray-800 cursor-pointer transition-colors duration-300 hover:text-green-400">
            <Link
              to="/cart"
              className="no-underline text-black hover:text-green-400"
            >
              <span data-testid="cart-count" className="text-green-300">🛒</span>({cartCount} items)
            </Link>
          </li>
          <li className="px-4 py-2 mx-1">
            <button
              className="px-4 py-2 bg-green-300 text-black rounded-lg border-none cursor-pointer font-bold transition-colors duration-300 hover:bg-green-400"
              onClick={() => {
                setBtnName(btnName === "Login" ? "Logout" : "Login");
              }}
            >
              {userInfo?.user?.name}/{btnName}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
