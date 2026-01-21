// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyADEy9ZeH4wPyipl71-5dNcsBJG0bh7Ld4",
  authDomain: "webassignment02-34b0b.firebaseapp.com",
  projectId: "webassignment02-34b0b",
  storageBucket: "webassignment02-34b0b.firebasestorage.app",
  messagingSenderId: "367735051926",
  appId: "1:367735051926:web:897331929fbcc72fa414b7",
  measurementId: "G-7CH5TL30X2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
