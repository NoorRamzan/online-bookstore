import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3001/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.user) {
        toast.success("Login successful!");

        // ✅ Store token and user info correctly
        localStorage.setItem(
          "user",
          JSON.stringify({
            token: data.token,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
          })
        );

        // ✅ Optional role-based navigation
        if (data.user.role === "admin") {
          navigate("/dashboard");
        } else {
          navigate("/home");
        }
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764]">
      <div className="w-full max-w-sm bg-slate-900 backdrop-blur-md rounded-xl shadow-lg p-8 relative border border-white/30">
        <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-orange-600 p-5 rounded-full shadow-md">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5.121 17.804A7 7 0 0112 15a7 7 0 016.879 2.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>

        <form className="mt-16" onSubmit={handleLogin}>
          <div className="mb-6">
            <div className="flex items-center border-b border-white/40 pb-2">
              <FaEnvelope className="text-white mr-2" />
              <input
                type="email"
                placeholder="Email ID"
                className="bg-transparent placeholder-white text-white outline-none w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center border-b border-white/40 pb-2">
              <FaLock className="text-white mr-2" />
              <input
                type="password"
                placeholder="Password"
                className="bg-transparent placeholder-white text-white outline-none w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-white mb-6">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-md transition"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
