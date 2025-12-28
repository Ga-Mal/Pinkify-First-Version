import { useState } from "react";
import { useNavigate, Link } from "react-router";
import Swal from "sweetalert2";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { supabase } from "../utils/client-subapase";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill in all fields!",
      });
      setLoading(false);
      return;
    }

    const { data: user } = await supabase
      .from("users")
      .select("*")
      .eq("user_email", email)
      .single();

    // Check Email Is Found Or No
    if (!user) {
      Swal.fire({
        icon: "error",
        title: "Email Not Founded ❗",
        text: "Your Email Is Not Founded, Please Create An Account 💜",
        confirmButtonText: "Ok",
      });
      setLoading(false);
      return;
    }

    // Compare Two Passwords
    if (user.password !== password) {
      Swal.fire({
        icon: "error",
        title: "Your Password Is Wrong ❌",
        text: "Please... Make sure you type your password correctly",
        timer: 2000,
      });
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "user_session",
      JSON.stringify({
        name: user.user_name,
        role: user.role,
      })
    );

    if (user) navigate("/");
    Swal.fire({
      icon: "success",
      title: "Welcome In Pinkify",
      timer: 2000,
    });
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center h-[90vh] md:h-screen">
      <div className="w-[80%] md:max-w-sm bg-purple-100 rounded-xl shadow-2xl overflow-hidden p-6 ">
        <div className="text-center md:mb-6">
          <h2 className="text-2xl font-extrabold text-purple-600 text-primary">
            Welcome Back
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Please sign in to your account
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-700 mb-0.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-purple-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors text-sm"
              placeholder="admin@example.com for Admin"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="block text-xs font-medium text-gray-700 mb-0.5">
              Password
            </label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-1.5 pr-10 border focus:ring-purple-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors text-sm"
              placeholder="••••••••"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-6.5 text-gray-500 hover:text-purple-600 transition-colors">
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full py-2 px-4 bg-purple-700 hover:bg-purple-900 text-white font-bold rounded-lg shadow-md hover:shadow-lg transform transition-all hover:scale-105 duration-300 cursor-pointer text-sm">
            Sign In
          </button>
          {/* Sign up */}
          <p className="text-center text-sm mt-6">
            Create Account!
            <Link
              to="/register"
              className="text-purple-700 font-semibold cursor-pointer">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
