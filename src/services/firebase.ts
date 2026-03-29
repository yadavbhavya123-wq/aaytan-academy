// src/services/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfPYGRh_KapmsH2kqnEjS06-akUJeL7AY",
  authDomain: "aaytan-academy-e4124.firebaseapp.com",
  projectId: "aaytan-academy-e4124",
  storageBucket: "aaytan-academy-e4124.appspot.com",
  messagingSenderId: "422744397963",
  appId: "1:422744397963:android:f6641d8c4ed2ec4be71c8e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

const enablePersistence = async () => {
  try {
    await enableIndexedDbPersistence(db);
    console.log("Firestore offline persistence enabled ✅");
  } catch (err: any) {
    if (err.code === "failed-precondition") console.warn("Multiple tabs open.");
    else if (err.code === "unimplemented") console.warn("Browser not supported.");
  }
};

enablePersistence();