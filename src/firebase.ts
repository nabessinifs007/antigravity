import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBkOk9TePxHWn_M4VHoxBLcEgQul7k9JnU",
  authDomain: "kendo-app-e42ac.firebaseapp.com",
  databaseURL: "https://kendo-app-e42ac-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kendo-app-e42ac",
  storageBucket: "kendo-app-e42ac.firebasestorage.app",
  messagingSenderId: "766531858345",
  appId: "1:766531858345:web:4182e9411bfe0ee468deb8"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
