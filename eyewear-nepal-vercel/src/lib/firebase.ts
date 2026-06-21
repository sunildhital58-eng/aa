import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCX7je8gIYDu3mA9vKm6aj0OQziI6kyjFg",
  authDomain: "project-69be55c4-98db-4e0f-b04.firebaseapp.com",
  projectId: "project-69be55c4-98db-4e0f-b04",
  storageBucket: "project-69be55c4-98db-4e0f-b04.firebasestorage.app",
  messagingSenderId: "891209645188",
  appId: "1:891209645188:web:205a51c64af538342116d1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
