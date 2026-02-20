import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace these with your actual Firebase project settings
const firebaseConfig = {
  apiKey: "AIzaSyCHwSz5-K1JRpbc3pISOJidtqlQpEwC6ag",
  authDomain: "test1-ca851.firebaseapp.com",
  databaseURL: "https://test1-ca851.firebaseio.com",
  projectId: "test1-ca851",
  storageBucket: "test1-ca851.firebasestorage.app",
  messagingSenderId: "362816511015",
  appId: "1:362816511015:web:2b68fa80188cd7b0d94202",
  measurementId: "G-NEN2Y3L7QE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
