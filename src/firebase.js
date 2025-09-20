// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkKA5m-A5DkMsiDTPuvkINPpqnO35CFes",
  authDomain: "nigeriya.firebaseapp.com",
  projectId: "nigeriya",
  storageBucket: "nigeriya.firebasestorage.app",
  messagingSenderId: "1097222422267",
  appId: "1:1097222422267:web:bbf6f626ad472807197a5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Add this line to export the auth object
export const auth = getAuth(app);