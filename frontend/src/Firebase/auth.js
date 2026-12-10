import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_firebase_api_key,
  authDomain: "plantcare-391f1.firebaseapp.com",
  projectId: "plantcare-391f1",
  storageBucket: "plantcare-391f1.firebasestorage.app",
  messagingSenderId: "150952464641",
  appId: "1:150952464641:web:8f628af0c7673fecfa0b00",
  measurementId: "G-1YV8RX7QG6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);