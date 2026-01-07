import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD2Q0dfjstvEw09dwzcliNHdpAuhQ4hGtU",
  authDomain: "ipia-baza.firebaseapp.com",
  projectId: "ipia-baza",
  storageBucket: "ipia-baza.firebasestorage.app",
  messagingSenderId: "672217194024",
  appId: "1:672217194024:web:9ed523f1cb381dc2a55f1d"
};

const app = initializeApp(firebaseConfig);

window.auth = getAuth(app);
window.db = getFirestore(app);
