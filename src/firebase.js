import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase Configuration (Provided by User)
const firebaseConfig = {
  apiKey: "AIzaSyDKVBl20aP9g6tPp_KsUp7MaoREHuig06Y",
  authDomain: "saduguru-36295.firebaseapp.com",
  databaseURL: "https://saduguru-36295-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "saduguru-36295",
  storageBucket: "saduguru-36295.firebasestorage.app",
  messagingSenderId: "980250529470",
  appId: "1:980250529470:web:e192d6c1ac40ebed9ed8ef",
  measurementId: "G-JNEDETGHEJ"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize and Export Services
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
