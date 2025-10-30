import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBz866wToMDfCshBwT1M9O9vEmw65XAGek",
  authDomain: "gadgetcommerce-cd305.firebaseapp.com",
  projectId: "gadgetcommerce-cd305",
  storageBucket: "gadgetcommerce-cd305.firebasestorage.app",
  messagingSenderId: "374506333733",
  appId: "1:374506333733:web:f2b52bf512b989a56081cc",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
