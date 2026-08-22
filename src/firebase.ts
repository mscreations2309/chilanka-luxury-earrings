import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "chilanka-3565a",
  appId: "1:359192952240:web:74d7e0445dd56effb96a75",
  storageBucket: "chilanka-3565a.firebasestorage.app",
  apiKey: "AIzaSyAJovlK3M7KTsSVmgBEgHyoTQvopYvFqIQ",
  authDomain: "chilanka-3565a.firebaseapp.com",
  messagingSenderId: "359192952240",
  measurementId: "G-XH7ERGVHLE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const firestore = getFirestore(app);
