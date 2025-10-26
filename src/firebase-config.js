// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEGAIZDVlAovIjv_Er529JdvUdBFNc7As",
  authDomain: "chat-application-34dab.firebaseapp.com",
  projectId: "chat-application-34dab",
  storageBucket: "chat-application-34dab.firebasestorage.app",
  messagingSenderId: "1055933101505",
  appId: "1:1055933101505:web:56ccad2850b47cd348ab40",
  measurementId: "G-R09J0PN48Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);