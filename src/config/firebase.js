// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZJQhpfmuZE-m8c8vmNDbmX3bqvu3YRqA",
  authDomain: "vite-contact-cd2eb.firebaseapp.com",
  projectId: "vite-contact-cd2eb",
  storageBucket: "vite-contact-cd2eb.firebasestorage.app",
  messagingSenderId: "608788151207",
  appId: "1:608788151207:web:d756d2bb1807e3e78ed482"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);