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
import SignIn from "./components/SignIn";
import Login from "./components/Login";
import { signOut } from "firebase/auth";
import Message from "./components/Message";
const GUEST_USER_ID = 808;
import { deleteUser } from "./config/idb";
import Navbar from "./components/Navbar";
import Leaderboard from "./Pages/Leaderboard";

function App() {
  const navigate = useNavigate();
  let [message, setMessage] = useState("");
  let [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (loading) {
      return;
    }
    if (!user) {
      navigate("/login");
      setMessage("Please Login To Forward");
    } else {
      navigate("/");
    }
  }, [auth, loading, user]);

  // console.log(user);
  const handleLogout = async () => {
    await signOut(auth);
    await deleteUser(GUEST_USER_ID);
    setMessage("Logged out successfully");
  };

  return (
    <>
      <Navbar options={{ user, handleLogout }} />
      {message && <Message message={message} setMessage={setMessage} />}
      <Routes>
        <Route
          path="/"
          element={<Home user={user} auth={auth} setMessage={setMessage} />}
        />
        <Route path="/profile" element={<Profile user={user} setMessage={setMessage} />} />
        <Route path="/login" element={<Login setMessage={setMessage} />} />
        <Route path="/register" element={<SignIn setMessage={setMessage} />} />
         <Route path="/leaderboard" element={<Leaderboard user={user} setMessage={setMessage} />} />
      </Routes>
    </>
  );
}

export default App;
