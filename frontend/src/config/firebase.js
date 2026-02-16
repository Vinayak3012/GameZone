import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBOlPKuKmQq7zZvzUSeWsXANd51NPBpcMU",
  authDomain: "gamezone-9d498.firebaseapp.com",
  projectId: "gamezone-9d498",
  storageBucket: "gamezone-9d498.firebasestorage.app",
  messagingSenderId: "383633118322",
  appId: "1:383633118322:web:b14bf677b89106b2b81eeb",
  measurementId: "G-CVXJYHH6JM",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };


