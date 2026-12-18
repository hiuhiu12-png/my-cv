import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAWvI2aDyG4Y5Yz5yO1aJeJ9CNxtfJ8FTE",
  authDomain: "my-cv-57318.firebaseapp.com",
  projectId: "my-cv-57318",
  storageBucket: "my-cv-57318.firebasestorage.app",
  messagingSenderId: "892124680164",
  appId: "1:892124680164:web:c9089042317fef561b81f1",
  measurementId: "G-YCMJ0XLYK4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
