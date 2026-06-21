import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBAJvVX4BXRnW2uRUbAeS5fGDzw5G7OcUc",
    authDomain: "galliqueen-app.firebaseapp.com",
    projectId: "galliqueen-app",
    storageBucket: "galliqueen-app.firebasestorage.app",
    messagingSenderId: "892285032644",
    appId: "1:892285032644:web:63358ed52b98d6cb34d191"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

