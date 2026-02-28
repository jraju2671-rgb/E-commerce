import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyA_UniNi3yBxXQ9G5jPLa75xq42V4Sj2zY",
  authDomain: "voltcart-8727d.firebaseapp.com",
  projectId: "voltcart-8727d",
  storageBucket: "voltcart-8727d.appspot.com",
  messagingSenderId: "430880244413",
  appId: "1:430880244413:web:36c23b8362ce27681f2dd4",
  measurementId: "G-2Z2NVRM4LQ"
};


const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);
// Export only the initialized app and db. Import Firestore helpers
// like `collection` and `getDocs` from 'firebase/firestore' where needed.
export { app, db };
