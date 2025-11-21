// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPRaC6ctddzEVq_cClVHlASXKRVbfTB_Y",
  authDomain: "astro-authentication-ca568.firebaseapp.com",
  projectId: "astro-authentication-ca568",
  storageBucket: "astro-authentication-ca568.firebasestorage.app",
  messagingSenderId: "324652496188",
  appId: "1:324652496188:web:430084b7fc57ad60305a39"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = 'es';

export const firebase = {
    app,
    auth,
}
