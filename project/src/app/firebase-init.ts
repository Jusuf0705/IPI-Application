import { initializeApp, getApps, FirebaseApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyD2Q0dfjstvEw09dwzcliNHdpAuhQ4hGtU",
  authDomain: "ipia-baza.firebaseapp.com",
  projectId: "ipia-baza",
  storageBucket: "ipia-baza.firebasestorage.app",
  messagingSenderId: "672217194024",
  appId: "1:672217194024:web:9ed523f1cb381dc2a55f1d"
};

export function initFirebase(): FirebaseApp {
  if (!getApps().length) {
    return initializeApp(firebaseConfig);
  }
  return getApps()[0];
}
