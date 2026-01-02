// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQ-0U6EdRH_dGCLdjpkw-YsCgPzcJJbr8",
  authDomain: "car-rental-57ac5.firebaseapp.com",
  projectId: "car-rental-57ac5",
  storageBucket: "car-rental-57ac5.appspot.com",
  messagingSenderId: "505433534115",
  appId: "1:505433534115:web:31d344751e4e43d92b1916",
  measurementId: "G-QKLY5J4Z8B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);