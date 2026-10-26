import { useState } from "react";
import { auth, provider } from "../config/firebase";
import {
  signInWithEmailAndPassword,
  sendEmailVerification,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setMessage, setGameLoading, setErrorMessage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showVerification, setShowVerification] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setGameLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;
      await user.reload();
      // check verification
      if (!user.emailVerified) {
        setErrorMessage("Please verify your email first!");
        setShowVerification(true);
        return;
      } else {
        return navigate("/");
      }
    } catch (err) {
      setErrorMessage("User Does't Exist!");
      navigate("/register");
    } finally {
      setGameLoading(false);
    }
  };

  const resendVerification = async () => {
    const user = auth.currentUser;
    if (!user) {
      setErrorMessage("No user found. Please login again.");
      return;
    }
    await user.reload();
    // Check if already verified
    if (user.emailVerified) {
      setMessage("Your email is already verified");
      setShowVerification(false);
      return;
    }
    try {
      await sendEmailVerification(user);
      setMessage("Verification email sent again! Please check your inbox.");
    } catch (err) {
      setErrorMessage("Error sending email. Try again later.");
    }
    setShowVerification(false);
  };

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken(true);
      await handleRegisterUser(token);
    } catch (err) {
      console.log("Google sign",err);
      setErrorMessage("Error signing in with Google. Try again later.");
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
        navigate("/");
      }
      if (res.data.status === "failure") {
        setMessage("Redirect to home page");
        navigate("/");
      }
    } catch (err) {
      setErrorMessage("Error registering user. Try again later.");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-50">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Modal Card */}
      <div
        className="relative w-full max-w-md mx-4
        bg-slate-900/85 backdrop-blur-2xl
        border border-purple-500/25
        rounded-2xl shadow-[0_0_60px_rgba(168,85,247,0.2)]
        p-8 space-y-5 text-white z-10"
      >
        {/* Glow Border Layer */}
        <div className="absolute inset-0 rounded-2xl border border-cyan-400/10 pointer-events-none"></div>

        {/* Header */}
        <div className="text-center pb-4 border-b border-slate-800">
          <div className="text-3xl mb-2">🎮</div>
          <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Player Login
          </h2>
          <p className="text-slate-500 text-xs mt-1">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          {/* Email */}
          <div>
            <label className="text-xs text-slate-500 uppercase tracking-widest mb-1.5 block">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              required
              value={email}
              autoComplete="username"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
                bg-slate-800/80 border border-slate-700
                text-white placeholder-slate-600 text-sm
                focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30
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
                focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500/30
                outline-none transition-all duration-300"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-sm
              bg-gradient-to-r from-cyan-500 to-purple-600
              hover:from-purple-500 hover:to-cyan-500
              hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
              transition-all duration-300"
          >
            Login →
          </button>
        </form>

        {showVerification && (
          <button
            onClick={resendVerification}
            className="w-full py-3 rounded-xl font-bold text-sm
              bg-gradient-to-r from-amber-500 to-orange-500
              hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(245,158,11,0.5)]
              transition-all duration-300"
          >
            📧 Resend Email Verification
          </button>
        )}

        <p
          onClick={() => navigate("/register")}
          className="text-xs text-center text-slate-500 cursor-pointer hover:text-cyan-400 transition-colors duration-200"
        >
          Not registered yet?{" "}
          <span className="text-cyan-400 font-semibold hover:underline">
            Sign Up
          </span>
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 text-slate-600 text-xs">
          <div className="flex-1 h-px bg-slate-800"></div>
          OR
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <button
          onClick={signInWithGoogle}
          className="w-full py-3 rounded-xl font-bold text-sm
            bg-slate-800/80 border border-slate-700
            hover:border-purple-500/50
            hover:bg-slate-800
            hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]
            hover:scale-[1.02]
            transition-all duration-300 flex items-center justify-center gap-2"
        >
          <span>🌐</span> Continue with Google
        </button>

        {/* Guest Mode */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-xl font-semibold text-sm
            bg-transparent border border-slate-800
            text-slate-500
            hover:border-slate-600 hover:text-slate-300
            transition-all duration-300"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
