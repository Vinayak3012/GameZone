import { auth, provider } from "../config/firebase";
import { useState, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import SignIn from "../components/SignIn";
import Login from "../components/Login";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import Message from "../components/Message";
import NumberMatrix from "../components/game/NumberMatrix";
import Navbar from "../components/Navbar";
import ObjectPatternMatch from "../components/game/ObjectPatternMatch";

export default function Home() {
  let [screen, setScreen] = useState("Home");
  let [message, setMessage] = useState("");
  let [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (loading) {
      console.log("yes");
      return;
    }
    if (!user) {
      setScreen("Login");
      setMessage("Please Login To Forward");
    } else {
      setScreen("Home");
    }
  }, [auth, loading]);

  const handleLogout = async () => {
    await signOut(auth);
    setMessage("Logged out successfully");
  };

  return (
    <div>
      <Navbar />
      {message && <Message message={message} setMessage={setMessage} />}

      {screen == "SignIn" && (
        <SignIn setScreen={setScreen} setMessage={setMessage} />
      )}

      {screen == "Login" && (
        <Login setScreen={setScreen} setMessage={setMessage} />
      )}

      {screen == "Home" && (
        <div>
          {user && (
            <button
              onClick={handleLogout}
              className="mt-4 w-full py-2 px-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded"
            >
              Logout
            </button>
          )}

          {/* game */}

          {/* <NumberMatrix /> */}
          <ObjectPatternMatch />
        </div>
      )}
    </div>
  );
}
