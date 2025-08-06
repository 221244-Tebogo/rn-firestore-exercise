// firebase.ts

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCzeZoeJHMLBt3DJ7lV3vdTzp3huxRXQyQ",
  authDomain: "class-work-515be.firebaseapp.com",
  projectId: "class-work-515be",
  storageBucket: "class-work-515be.appspot.com",
  messagingSenderId: "491708305346",
  appId: "1:491708305346:web:bc6b2fbd86d1768a0e505b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
