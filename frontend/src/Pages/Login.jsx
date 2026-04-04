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
      // console.log("Login Error = ", err);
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
      // console.log(err.message);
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
      // console.log(err.message);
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
      // console.log("User Registering error", err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      {/* Modal Card */}
      <div
        className="relative w-full max-w-md mx-4 
  bg-slate-900/80 backdrop-blur-xl 
  border border-purple-500/30 
  rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.2)] 
  p-8 space-y-6 text-white"
      >
        {/* Glow Effect Layer */}
        <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 pointer-events-none"></div>

        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-700 pb-4">
          <h2 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Player Login
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-5">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            autoComplete="username"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl 
        bg-slate-800 border border-slate-700 
        focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40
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
        focus:border-purple-400 focus:ring-2 focus:ring-purple-400/40
        outline-none transition-all duration-300"
          />

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-lg
        bg-gradient-to-r from-cyan-500 to-purple-600
        hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
        transition-all duration-300"
          >
            Login
          </button>
        </form>

        {showVerification && (
          <button
            onClick={resendVerification}
            className="w-full py-3 rounded-xl font-semibold text-lg
        bg-gradient-to-r from-cyan-500 to-purple-600
        hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
        transition-all duration-300"
          >
            Resend Email Verification
          </button>
        )}

        <p
          onClick={() => navigate("/register")}
          className="text-sm text-center text-blue-600 cursor-pointer hover:underline"
        >
          Not Registered Yet? SignUp
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 text-gray-400 text-sm">
          <div className="flex-1 h-px bg-slate-700"></div>
          OR
          <div className="flex-1 h-px bg-slate-700"></div>
        </div>

        <button
          onClick={signInWithGoogle}
          className="w-full py-3 rounded-xl font-semibold text-lg
        bg-gradient-to-r from-purple-500 to-cyan-500
        hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,255,0.6)]
        transition-all duration-300"
        >
          Continue with Google
        </button>

        {/* Guest Mode */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-xl font-semibold
      bg-slate-800 border border-cyan-400/30
      hover:bg-slate-700 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]
      transition-all duration-300"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
