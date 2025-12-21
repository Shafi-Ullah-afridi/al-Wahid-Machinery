import React, { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const { getCartCount, setShowSearch } = useContext(ShopContext);

  const handleSearchClick = () => {
    navigate("/shop");
    setShowSearch(true);
    setVisible(false);
  };

  // Lock background scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "auto";
  }, [visible]);

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white">
        <div className="flex items-center justify-between py-5 font-medium px-4 sm:px-8">
          {/* LOGO */}
          <p
            onClick={() => navigate("/")}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold cursor-pointer"
          >
            UMS
          </p>

          {/* DESKTOP MENU */}
          <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
            <NavLink to="/">HOME</NavLink>
            <NavLink to="/shop">SHOP</NavLink>
            <NavLink to="/about">ABOUT</NavLink>
            <NavLink to="/contact">CONTACT</NavLink>
          </ul>

          {/* ICONS */}
          <div className="flex items-center gap-6">
            {/* SEARCH */}
            <img
              onClick={handleSearchClick}
              className="w-5 cursor-pointer"
              src={assets.search_icon}
              alt="search"
            />

            {/* PROFILE DROPDOWN */}
            <div className="group relative">
              <Link to="/login">
                <img
                  className="w-5 cursor-pointer"
                  src={assets.profile_icon}
                  alt="profile"
                />
              </Link>

            {/*  <div className="hidden group-hover:block absolute right-0 pt-4 z-50">
                <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded shadow">
                  <Link to="/my-profile">
                    <p className="cursor-pointer hover:text-black">
                      My Profile
                    </p>
                  </Link>
                  <p
                    onClick={() => navigate("/order")}
                    className="cursor-pointer hover:text-black"
                  >
                    Order
                  </p>
                  <p className="cursor-pointer hover:text-black">
                    Logout
                  </p>
                </div>
              </div>
              */}
            </div>

            {/* CART */}
            <Link to="/cart" className="relative">
              <img src={assets.cart_icon} className="w-5" alt="cart" />
              <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white rounded-full text-[8px]">
                {getCartCount()}
              </p>
            </Link>

            {/* MOBILE MENU ICON */}
            <img
              onClick={() => setVisible(true)}
              src={assets.menu_icon}
              className="w-5 cursor-pointer sm:hidden"
              alt="menu"
            />
          </div>
        </div>
      </header>

      {/* BACKDROP */}
      <div
        onClick={() => setVisible(false)}
        className={`fixed inset-0 z-[90] bg-black/40 transition-opacity ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 max-w-sm bg-white z-[100] transition-transform duration-300 ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-4 cursor-pointer"
          >
            <img
              className="h-4 rotate-90"
              src={assets.dropdown_icon}
              alt="back"
            />
            <p>Back</p>
          </div>

          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/shop">
            Shop
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/about">
            About
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border" to="/contact">
            Contact
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
