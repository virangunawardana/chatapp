import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB-nkqKCvuF8BAB_bxSSiOsNoei-O2YQUE",
  authDomain: "chatapp-503b9.firebaseapp.com",
  projectId: "chatapp-503b9",
  storageBucket: "chatapp-503b9.firebasestorage.app",
  messagingSenderId: "931186202360",
  appId: "1:931186202360:web:cd30d2c63ddf39379ccd0d",
  measurementId: "G-Z5ZTV473TB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);