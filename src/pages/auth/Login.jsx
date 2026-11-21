import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  Building2,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const roles = [
    {
      id: "admin",
      title: "Administrator",
      description: "Manage the entire campus",
      icon: ShieldCheck,
    },
    {
      id: "teacher",
      title: "Teacher",
      description: "Manage classes and students",
      icon: BookOpen,
    },
    {
      id: "student",
      title: "Student",
      description: "Access your academic portal",
      icon: GraduationCap,
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Demo login only. Replace with backend authentication.
    localStorage.setItem("user", JSON.stringify({
      email: email,
      role: role,
    }));

    localStorage.setItem("role", role);

    if (role === "admin") {
      navigate("/admin");
    } else if (role === "teacher") {
      navigate("/teacher");
    } else {
      navigate("/student");
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-[120px] -top-32 -left-32"></div>
      <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-[120px] -bottom-32 -right-32"></div>

      <div className="relative w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white text-black mb-4">
            <Building2 size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Campus<span className="text-gray-400">Cloud</span>
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Your campus. One connected platform.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#111111] border border-white/10 rounded-3xl p-7 sm:p-8 shadow-2xl">

          <div className="mb-7">
            <h2 className="text-2xl font-semibold">Welcome back</h2>
            <p className="text-gray-500 text-sm mt-1">
              Sign in to continue to your dashboard.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-sm text-gray-300 font-medium mb-3 block">
              Select your account
            </label>

            <div className="grid grid-cols-3 gap-2">
              {roles.map((item) => {
                const Icon = item.icon;
                const active = role === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setRole(item.id);
                      setError("");
                    }}
                    className={`rounded-xl border p-3 flex flex-col items-center gap-2 transition-all ${
                      active
                        ? "bg-white text-black border-white"
                        : "bg-[#191919] text-gray-400 border-white/10 hover:border-white/40"
                    }`}
                  >
                    <Icon size={21} />
                    <span className="text-xs font-semibold">
                      {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="mb-5">
              <label className="text-sm text-gray-300 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#191919] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm outline-none focus:border-white/50 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="text-sm text-gray-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#191919] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-sm outline-none focus:border-white/50 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm mb-4">{error}</p>
            )}

            {/* Remember / Forgot */}
            <div className="flex justify-between items-center text-xs mb-6">
              <label className="flex items-center gap-2 text-gray-400">
                <input type="checkbox" className="accent-white" />
                Remember me
              </label>

              <button
                type="button"
                className="text-gray-300 hover:text-white"
              >
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-white text-black rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition"
            >
              Sign In
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-center gap-2 text-gray-500 text-xs">
            <ShieldCheck size={15} />
            Secure Campus Access
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-7">
          © 2026 CampusCloud. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Login;