import { useState } from "react";
import { useNavigate, Link } from "react-router";
import Swal from "sweetalert2";
import face from "../assets/icons/facebook.svg";
import google from "../assets/icons/google.svg";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { supabase } from "../utils/client-subapase";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // 1️⃣ Validation
    if (!name || !email || !password || !confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill in all fields",
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Passwords do not match",
      });
      return;
    }

    if (password.length < 6) {
      Swal.fire({
        icon: "error",
        title: "Weak Password",
        text: "Password must be at least 6 characters",
      });
      return;
    }

    console.log(name, email, password, confirmPassword);

    // 2️⃣ Fake success (replace with real API / store)
    // Swal.fire({
    //   icon: "success",
    //   title: "Account Created",
    //   text: "Welcome 🎉",
    //   timer: 1500,
    //   showConfirmButton: false,
    // }).then(() => {
    //   navigate("/login");
    // });

    const { error } = await supabase.from("users").insert([
      {
        user_name: name,
        user_email: email,
        password: password,
        role: "user",
      },
    ]);

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Error While Registerd...",
        text: error.message,
        timer: 2000,
      });
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    navigate("/login");
  };

  return (
    <div className="md:min-h-screen py-20 px-4">
      <div className="w-[80%] md:max-w-sm mx-auto bg-purple-100 rounded-xl shadow-xl p-6 my-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-purple-700">
            Create Account
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Please sign up to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              id="email"
              type="email"
              placeholder="01000000000"
              className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="block text-xs font-medium text-gray-700 mb-1">
              Password
            </label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 pr-10 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-7.5 text-gray-500 hover:text-purple-600 transition">
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <div className="relative">
            <label
              htmlFor="confirm-password"
              className="block text-xs font-medium text-gray-700 mb-1">
              Confirm Password
            </label>

            <input
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 pr-10 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-7.5 text-gray-500 hover:text-purple-600 transition">
              {showConfirmPassword ? (
                <FiEyeOff size={18} />
              ) : (
                <FiEye size={18} />
              )}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-purple-700 hover:bg-purple-900 text-white font-bold rounded-lg transition">
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm text-gray-500">أو</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Social */}
        <button className="w-full bg-purple-200 p-3 cursor-pointer rounded-lg flex items-center justify-center gap-2 hover:bg-purple-300 transition">
          Continue With Google
          <img src={google} className="w-5" />
        </button>

        <button className="mt-3 w-full bg-purple-200 p-3 cursor-pointer rounded-lg flex items-center justify-center gap-2 hover:bg-purple-300 transition">
          Continue With Facebook
          <img src={face} className="w-5" />
        </button>

        {/* Login */}
        <p className="text-center text-sm mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-700 cursor-pointer font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
