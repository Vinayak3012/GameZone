import { useState } from "react";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";

export default function SignIn({ setMessage, setGameLoading, setErrorMessage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setGameLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;
      await sendEmailVerification(user);
      setMessage("Verification email sent! Please check your inbox.");

      const uniqueName = `${username}_${Math.random().toString(36).slice(2, 6)}`;
      await updateProfile(user, {
        displayName: uniqueName,
      });

      const token = await user.getIdToken(true);
      await handleRegisterUser(token);
    } catch (err) {
      // console.log(err);
      setErrorMessage("Account is already Registered! Please Login");
    } finally {
      setGameLoading(false);
    }
  };

  const handleRegisterUser = async (token) => {
    try {
      let res = await axios.post(
        "http://localhost:5555/api/register",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (res.data.status === "success") {
        setMessage(res.data.message);
        navigate("/login");
      } else {
        setMessage(res.data.message);
        navigate("/login");
      }
    } catch (err) {
      // console.log("User Registering error", err);
      setErrorMessage("Error registering user. Try again later.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-49">
      {/* Modal Card */}
      <div
        className="relative w-full max-w-md mx-4
  bg-slate-900/80 backdrop-blur-xl
  border border-purple-500/30
  rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.2)]
  p-8 space-y-6 text-white"
      >
        {/* Soft Neon Border Layer */}
        <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 pointer-events-none"></div>

        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-700 pb-4">
          <h2 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Create Account
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
        bg-slate-800 border border-slate-700
        focus:border-purple-400 focus:ring-2 focus:ring-purple-400/40
        outline-none transition-all duration-300"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
        bg-slate-800 border border-slate-700
        focus:border-purple-400 focus:ring-2 focus:ring-purple-400/40
        outline-none transition-all duration-300"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
        bg-slate-800 border border-slate-700
        focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40
        outline-none transition-all duration-300"
          />

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-lg
        bg-gradient-to-r from-purple-500 to-cyan-500
        hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,255,0.6)]
        transition-all duration-300"
          >
            Sign Up
          </button>

          {/* Switch to Login */}
          <p
            onClick={() => navigate("/login")}
            className="text-sm text-center text-gray-400 cursor-pointer
        hover:text-cyan-400 transition duration-200"
          >
            Already have an account?
            <span className="text-cyan-400 ml-1">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}
