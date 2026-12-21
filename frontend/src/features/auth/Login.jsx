
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { getCurrentUser, loginUser } from "./authService";
import { useAuth } from "./AuthContext";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const { setUser } = useAuth();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await loginUser(formData);

      const userResponse = await getCurrentUser();

      setUser(userResponse.data);

      setSuccess(response.message);

      navigate("/dashboard");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Brainly<span className="text-purple-500">.</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Welcome back! Continue building your second brain.
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8">

          <h2 className="text-2xl font-semibold mb-2">
            Welcome back
          </h2>

          <p className="text-gray-400 text-sm mb-6">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm">
                {error}
              </p>
            )}

            {/* Success */}
            {success && (
              <p className="text-green-400 text-sm">
                {success}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 rounded-lg py-3 font-medium transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          {/* Register Link */}
          <p className="text-center text-gray-400 text-sm mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-purple-400 cursor-pointer hover:text-purple-300">
              Sign up
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;
