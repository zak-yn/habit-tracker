import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwTC1eGe7hxClyQoTNHmZ92A7lHJMTOjk",
  authDomain: "my-habit-tracker-a2c7c.firebaseapp.com",
  projectId: "my-habit-tracker-a2c7c",
  storageBucket: "my-habit-tracker-a2c7c.firebasestorage.app",
  messagingSenderId: "247741472584",
  appId: "1:247741472584:web:57b81b1c9ebddff250dd7d",
  measurementId: "G-NR9SJEL21B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
