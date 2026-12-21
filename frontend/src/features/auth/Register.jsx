
import { useState } from "react";
import { registerUser } from "./authService.js";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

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

            const response = await registerUser(formData);

            setSuccess(response.message);

            setFormData({
                username: "",
                email: "",
                password: ""
            });

            navigate("/login");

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
                        Create your account and start building your second brain.
                    </p>
                </div>

                {/* Register Form */}
                <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8">

                    <h2 className="text-2xl font-semibold mb-2">
                        Create an account
                    </h2>

                    <p className="text-gray-400 text-sm mb-6">
                        Enter your details to get started.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
                        <div>
                            <label className="block text-sm mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter your username"
                                required
                                className="w-full bg-[#111111] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
                            />
                        </div>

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
                                placeholder="Create a password"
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
                            {loading ? "Creating account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Login Link - we'll connect this later */}
                    <p className="text-center text-gray-400 text-sm mt-6">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-purple-400 hover:text-purple-300"
                        >
                            Sign In
                        </Link>
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Register;
