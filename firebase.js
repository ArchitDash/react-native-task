// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjiRyFtuWkNWzCn1nDhv-tL9RzAyLvlWI",
  authDomain: "react-native-task-3c519.firebaseapp.com",
  projectId: "react-native-task-3c519",
  storageBucket: "react-native-task-3c519.firebasestorage.app",
  messagingSenderId: "942668238231",
  appId: "1:942668238231:web:a246bef1411cb1bff788d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
