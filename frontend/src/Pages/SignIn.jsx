import { useState } from "react";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { ArrowRight } from "lucide-react";
import GameZoneLogo from "../assets/logo.png";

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
    <main className="auth-shell">
      <section className="auth-card">
        <img className="auth-brand" src={GameZoneLogo} alt="GameZone" />
        <h1>Create your account</h1>
        <p>Join GameZone and start your next challenge.</p>

        <form onSubmit={handleAuth} className="auth-form">
          <label htmlFor="register-username">
            Username
            <input
              id="register-username"
              type="text"
              placeholder="Your gamer tag"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control"
            />
          </label>

          <label htmlFor="register-email">
            Email
            <input
              id="register-email"
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
            />
          </label>

          <label htmlFor="register-password">
            Password
            <input
              id="register-password"
              type="password"
              placeholder="Create a password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
            />
          </label>

          <button type="submit" className="button-primary">
            Create account <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={() => navigate("/login")}>
            Sign in
          </button>
        </p>
      </section>
    </main>
  );
}
