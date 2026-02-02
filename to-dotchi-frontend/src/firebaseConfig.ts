// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCVwkl4436sFJ4UTVMOSWN0dm9ae_wQXNE",
    authDomain: "to-dotchi.firebaseapp.com",
    projectId: "to-dotchi",
    storageBucket: "to-dotchi.firebasestorage.app",
    messagingSenderId: "423793625269",
    appId: "1:423793625269:web:f161cedeaae389e3b6d6fc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };
