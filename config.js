const firebaseConfig = {
  apiKey: "APNI_ASLI_API_KEY_YAHAN_DALIYE",
  authDomain: "students-book-d5e37.firebaseapp.com",
  projectId: "students-book-d5e37",
  storageBucket: "students-book-d5e37.firebasestorage.app",
  messagingSenderId: "75848269402",
  appId: "1:75848269402:web:3b9d3eee4969ff48342263"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
