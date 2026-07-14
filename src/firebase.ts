import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase 설정값을 아래 placeholder에 직접 입력하세요.
// Firebase Console → 프로젝트 설정 → 웹 앱에서 확인할 수 있습니다.
const firebaseConfig = {
  apiKey: "AIzaSyB13nMtW5AttNKLytoaYRZK9M3yQZvc3bQ",
  authDomain: "vibe-coding-d481f.firebaseapp.com",
  databaseURL: "https://vibe-coding-d481f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vibe-coding-d481f",
  storageBucket: "vibe-coding-d481f.firebasestorage.app",
  messagingSenderId: "937289990063",
  appId: "1:937289990063:web:534e5e1eb80b438d2b395a"
};
console.log("firebaseConfig 확인:", firebaseConfig);
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
