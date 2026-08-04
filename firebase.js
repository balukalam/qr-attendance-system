import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDyjdo1okGaCqqRFCxbxWe7Nn5i69GCdwI",
  authDomain: "qr-attendance-7a95c.firebaseapp.com",
  projectId: "qr-attendance-7a95c",
  storageBucket: "qr-attendance-7a95c.firebasestorage.app",
  messagingSenderId: "203094498120",
  appId: "1:203094498120:web:810112d52675843172317d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);