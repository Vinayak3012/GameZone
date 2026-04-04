import { useState } from "react";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";

export default function SignIn({
  setMessage,
  setGameLoading,
  setErrorMessage,
}) {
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
      setErrorMessage("Account is already Registered! Please Login");
    } finally {
      setGameLoading(false);
    }
  };

  const handleRegisterUser = async (token) => {
    try {
      let res = await axios.post(
        "https://project-u1ch6.vercel.app/api/register",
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
      setErrorMessage("Error registering user. Try again later.");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-[50]">
      {/* Ambient glows */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Modal Card */}
      <div
        className="relative w-full max-w-md mx-4
        bg-slate-900/85 backdrop-blur-2xl
        border border-purple-500/25
        rounded-2xl shadow-[0_0_60px_rgba(168,85,247,0.2)]
        p-8 space-y-5 text-white z-10"
      >
        {/* Soft Neon Border Layer */}
        <div className="absolute inset-0 rounded-2xl border border-cyan-400/10 pointer-events-none"></div>

        {/* Header */}
        <div className="text-center pb-4 border-b border-slate-800">
          <div className="text-3xl mb-2">🚀</div>
          <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-slate-500 text-xs mt-1">Join the arena today</p>
        </div>

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          {/* Username */}
          <div>
            <label className="text-xs text-slate-500 uppercase tracking-widest mb-1.5 block">
              Username
            </label>
            <input
              type="text"
              placeholder="Your gamer tag"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
                bg-slate-800/80 border border-slate-700
                text-white placeholder-slate-600 text-sm
                focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500/30
                outline-none transition-all duration-300"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-slate-500 uppercase tracking-widest mb-1.5 block">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
                bg-slate-800/80 border border-slate-700
                text-white placeholder-slate-600 text-sm
                focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500/30
                outline-none transition-all duration-300"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs text-slate-500 uppercase tracking-widest mb-1.5 block">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
                bg-slate-800/80 border border-slate-700
                text-white placeholder-slate-600 text-sm
                focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30
                outline-none transition-all duration-300"
            />
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-sm
              bg-gradient-to-r from-purple-500 to-cyan-500
              hover:from-cyan-500 hover:to-purple-500
              hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
              transition-all duration-300"
          >
            Create Account →
          </button>

          {/* Switch to Login */}
          <p
            onClick={() => navigate("/login")}
            className="text-xs text-center text-slate-500 cursor-pointer transition-colors duration-200"
          >
            Already have an account?{" "}
            <span className="text-cyan-400 font-semibold hover:underline ml-1">
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
