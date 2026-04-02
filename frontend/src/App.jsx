import "./App.css";
import { auth } from "./config/firebase";
import { useState, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";
import SignIn from "./Pages/SignIn";
import Login from "./Pages/Login";
import { signOut } from "firebase/auth";
import Message from "./components/Message";
const GUEST_USER_ID = 808;
import { deleteUser } from "./config/idb";
import Navbar from "./components/Navbar";
import Leaderboard from "./Pages/Leaderboard";
import Loading from "./components/Loader";
import Games from "./Pages/Games";

function App() {
  const navigate = useNavigate();
  let [message, setMessage] = useState("");
  let [errorMessage, setErrorMessage] = useState("");
  let [gameLoading, setGameLoading] = useState(false);
  let [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    const checkUser = async () => {
      if (loading) return;
      if (!user) {
        navigate("/login");
        return;
      }
      await user.reload();
      if (!user.emailVerified) {
        navigate("/login");
        setErrorMessage("Please verify your email first");
        return;
      }
      navigate("/");
    };

    checkUser();
  }, [loading, user]);

  // console.log(user);
  const handleLogout = async () => {
    setGameLoading(true);
    await signOut(auth);
    await deleteUser(GUEST_USER_ID);
    setMessage("Logged out Successfully");
    setGameLoading(false);
  };

  return (
    <>
      <Navbar options={{ user, handleLogout }} />
      {message && <Message message={message} setMessage={setMessage} />}
      {errorMessage && (
        <Message
          message={errorMessage}
          setMessage={setErrorMessage}
          status="error"
        />
      )}

      {gameLoading && <Loading />}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              user={user}
              auth={auth}
              setMessage={setMessage}
              setGameLoading={setGameLoading}
              setErrorMessage={setErrorMessage}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <Profile
              user={user}
              setMessage={setMessage}
              setGameLoading={setGameLoading}
              setErrorMessage={setErrorMessage}
            />
          }
        />
        <Route
          path="/login"
          element={
            <Login
              setMessage={setMessage}
              setGameLoading={setGameLoading}
              setErrorMessage={setErrorMessage}
            />
          }
        />
        <Route
          path="/register"
          element={
            <SignIn
              setMessage={setMessage}
              setGameLoading={setGameLoading}
              setErrorMessage={setErrorMessage}
            />
          }
        />
        <Route
          path="/leaderboard"
          element={
            <Leaderboard
              user={user}
              setMessage={setMessage}
              setGameLoading={setGameLoading}
              setErrorMessage={setErrorMessage}
            />
          }
        />
        <Route path="/games" element={<Games />} />
      </Routes>
    </>
  );
}

export default App;
