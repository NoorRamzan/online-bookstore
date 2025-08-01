import React, { useState } from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3001/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          role,
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        toast.success("Registration successful!");
        navigate("/login");
      } else {
        toast.error(data.message || "Registration failed!");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error("Error:", error);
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

        <form className="mt-16" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-6">
            <div className="flex items-center border-b border-white/40 pb-2">
              <FaUser className="text-white mr-2" />
              <input
                type="text"
                placeholder="Full Name"
                className="bg-transparent placeholder-white text-white outline-none w-full"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Password */}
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

          {/* Confirm Password */}
          <div className="mb-6">
            <div className="flex items-center border-b border-white/40 pb-2">
              <FaLock className="text-white mr-2" />
              <input
                type="password"
                placeholder="Confirm Password"
                className="bg-transparent placeholder-white text-white outline-none w-full"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <div className="flex items-center border-b border-white/40 pb-2">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-transparent text-white outline-none w-full"
              >
                <option className="text-black" value="user">User</option>
                <option className="text-black" value="admin">Admin</option>
              </select>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center text-xs text-white mb-6">
            <input type="checkbox" className="mr-2" required />
            <p>I agree to the Terms & Conditions</p>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-md transition"
          >
            REGISTER
          </button>

          {/* Login Link */}
          <p className="mt-4 text-center text-sm text-white">
            Already have an account?{" "}
            <Link to="/login" className="text-orange-400 hover:underline">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
