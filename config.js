const firebaseConfig = {
  apiKey: "AIzaSyAq7R-qdVf3addpDpYknfenJ0ymLSgMAE8",
  authDomain: "student-book-d4af8.firebaseapp.com",
  projectId: "student-book-d4af8",
  storageBucket: "student-book-d4af8.firebasestorage.app",
  messagingSenderId: "748043244266",
  appId: "1:748043244266:web:aebbb863abf06acc91fd93",
  measurementId: "G-GHXPWYXG4G"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
