
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock, FiMail, FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_BASE}/api/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            if (!data.token) {
                throw new Error("Authentication token was not received");
            }

            sessionStorage.setItem("adminToken", data.token);
            sessionStorage.setItem("adminUser", JSON.stringify(data.admin));

            navigate("/admin/projects", { replace: true });

        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#080D0B] flex items-center justify-center px-5 py-12 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute w-96 h-96 bg-[#C6A96B]/10 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
            <div className="absolute w-96 h-96 bg-[#17231C]/80 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

            <div className="relative w-full max-w-md">

                {/* Back to Portfolio */}
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 text-[#A4AEA8] hover:text-[#C6A96B] transition mb-8 text-sm"
                >
                    <FiArrowLeft />
                    Back to Portfolio
                </button>

                {/* Login Card */}
                <div className="bg-[#101713] border border-[#C6A96B]/20 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/40">

                    {/* Logo */}
                    <div className="flex justify-center mb-7">
                        <div className="w-16 h-16 rounded-2xl bg-[#C6A96B]/10 border border-[#C6A96B]/30 flex items-center justify-center">
                            <FiLock className="text-[#C6A96B] text-3xl" />
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="text-center mb-8">
                        <p className="text-[#C6A96B] text-xs tracking-[0.3em] uppercase mb-3">
                            Administration
                        </p>

                        <h1 className="text-3xl font-serif text-[#F5F5F0] mb-3">
                            Welcome Back
                        </h1>

                        <p className="text-[#A4AEA8] text-sm">
                            Sign in to manage your portfolio.
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-xl p-3 mb-5">
                            {error}
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-[#F5F5F0] text-sm mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A4AEA8]" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@example.com"
                                    required
                                    autoComplete="username"
                                    className="w-full bg-[#080D0B] border border-[#A4AEA8]/20 rounded-xl py-3.5 pl-12 pr-4 text-[#F5F5F0] placeholder:text-[#A4AEA8]/50 outline-none focus:border-[#C6A96B] transition"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-[#F5F5F0] text-sm mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A4AEA8]" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="w-full bg-[#080D0B] border border-[#A4AEA8]/20 rounded-xl py-3.5 pl-12 pr-12 text-[#F5F5F0] placeholder:text-[#A4AEA8]/50 outline-none focus:border-[#C6A96B] transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A4AEA8] hover:text-[#C6A96B]"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#C6A96B] hover:bg-[#D8BD85] text-[#080D0B] font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-[#C6A96B]/10 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>

                    </form>

                    <div className="border-t border-[#A4AEA8]/10 mt-8 pt-6 text-center">
                        <p className="text-[#A4AEA8]/60 text-xs">
                            Authorized administrators only.
                        </p>
                    </div>

                </div>

                <p className="text-center text-[#A4AEA8]/40 text-xs mt-6">
                    © {new Date().getFullYear()} Portfolio Administration
                </p>

            </div>
        </div>
    );
}
