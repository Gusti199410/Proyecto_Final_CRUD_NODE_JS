
import dotenv from 'dotenv';
dotenv.config();

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: 'proyecto-final-2026.firebaseapp.com',
    projectId: 'proyecto-final-2026',
    storageBucket: 'proyecto-final-2026.firebasestorage.app',
    messagingSenderId: '1073082395600',
    appId: '1:1073082395600:web:ee12dadde7e7aeb67be7d5'
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
