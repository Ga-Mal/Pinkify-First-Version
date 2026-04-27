import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiLogOut,
  FiUser,
  FiLayout,
} from "react-icons/fi";
import useStore from "../zustand/store";
import { getUserSession } from "../utils/getUserSession";
import Swal from "sweetalert2";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  const session = getUserSession();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to log out? Your cart will be cleared.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, log me out",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("user_session");
        clearCart();
        navigate("/");

        // Optional: Show a quick success message
        Swal.fire({
          title: "Logged Out",
          text: "See you again soon!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
  ];

  return (
    <nav
      className={`fixed w-full z-11 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          : "py-5 bg-transparent"
      }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-10 transition-transform duration-500">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900 group-hover:text-purple-600 transition-colors italic uppercase">
              Pinkify
            </span>
          </Link>

          {/* 2. Desktop Navigation Links */}
          <div className="hidden md:flex items-center bg-gray-100/50 p-1.5 rounded-full px-2 border border-white/20 backdrop-blur-md">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? "bg-white text-purple-600 shadow-sm"
                      : "text-gray-500 hover:text-purple-600"
                  }`
                }>
                {link.name}
              </NavLink>
            ))}

            {session?.role === "admin" && (
              <NavLink
                to="/management"
                className={({ isActive }) =>
                  `px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-white text-purple-600 shadow-sm"
                      : "text-gray-500 hover:text-purple-600"
                  }`
                }>
                <FiLayout size={14} /> Management
              </NavLink>
            )}
          </div>

          {/* 3. Right Side: Actions (Cart & Auth) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-3 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-105 transition-all text-gray-700 hover:text-purple-600">
              <FiShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white ring-2 ring-white">
                  {cart.length}
                </span>
              )}
            </Link>

            <div className="h-8 w-px bg-gray-200 mx-2"></div>

            {session ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    Welcome back
                  </span>
                  <span className="text-sm font-black text-gray-900 leading-none">
                    {session.name.split(" ")[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-3 bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 cursor-pointer"
                  title="Logout">
                  <FiLogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-xs font-black uppercase tracking-[0.2em] rounded-full hover:bg-purple-600 shadow-xl shadow-gray-200 transition-all hover:-translate-y-1 active:scale-95">
                <FiUser size={16} /> Login
              </Link>
            )}
          </div>

          {/* 4. Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <Link to="/cart" className="relative p-2 text-gray-700">
              <FiShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-purple-600 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-900 focus:outline-none">
              {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Enhanced Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 ease-in-out overflow-hidden md:hidden ${
          isOpen ? "max-h-125 border-t border-gray-50" : "max-h-0"
        }`}>
        <div className="p-6 space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block text-2xl font-black uppercase italic tracking-tighter ${
                  isActive ? "text-purple-600" : "text-gray-400"
                }`
              }>
              {link.name}
            </NavLink>
          ))}
          {session?.role === "admin" && (
            <NavLink
              to="/management"
              onClick={() => setIsOpen(false)}
              className="block text-2xl font-black uppercase italic tracking-tighter text-gray-400">
              Management
            </NavLink>
          )}

          <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
            {session ? (
              <button
                onClick={handleLogout}
                className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                <FiLogOut size={18} /> Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full py-4 bg-gray-900 text-white text-center rounded-2xl font-black uppercase tracking-widest text-sm">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
