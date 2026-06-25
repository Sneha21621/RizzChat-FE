// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhIa7Cwa8qJLu6NpnoQrUWfyPRsFoCwv0",
  authDomain: "auth-2106.firebaseapp.com",
  projectId: "auth-2106",
  storageBucket: "auth-2106.firebasestorage.app",
  messagingSenderId: "430825178566",
  appId: "1:430825178566:web:49981c04adb5fccff79ec7",
  measurementId: "G-DY3L4GE256"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;