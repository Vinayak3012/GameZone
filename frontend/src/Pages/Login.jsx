import { useState } from "react";
import { auth, provider } from "../config/firebase";
import {
  signInWithEmailAndPassword,
  sendEmailVerification,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowRight, Gamepad2, Mail } from "lucide-react";
import GameZoneLogo from "../assets/logo.png";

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
    <main className="auth-shell">
      <section className="auth-card">
        <img className="auth-brand" src={GameZoneLogo} alt="GameZone" />
        <h1>Welcome back</h1>
        <p>Sign in to continue playing.</p>

        <form onSubmit={handleAuth} className="auth-form">
          <label htmlFor="login-email">
            Email
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              autoComplete="username"
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
            />
          </label>

          <label htmlFor="login-password">
            Password
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
            />
          </label>

          <button type="submit" className="button-primary">
            Sign in <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>

        {showVerification && (
          <button
            type="button"
            className="button-secondary"
            onClick={resendVerification}
          >
            <Mail size={16} aria-hidden="true" />
            Resend verification email
          </button>
        )}

        <p className="auth-switch">
          New to GameZone?{" "}
          <button type="button" onClick={() => navigate("/register")}>
            Create an account
          </button>
        </p>

        <div className="auth-divider">OR</div>

        <button
          type="button"
          className="button-secondary"
          onClick={signInWithGoogle}
        >
          <span className="google-mark" aria-hidden="true">G</span>
          Continue with Google
        </button>

        <button
          type="button"
          className="button-secondary"
          onClick={() => navigate("/")}
        >
          <Gamepad2 size={16} aria-hidden="true" />
          Continue as guest
        </button>
      </section>
    </main>
  );
}
