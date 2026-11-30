/* === IMPORT === */

import './style.css'
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';



/** FIREBASE CONFIG */
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore, collection, addDoc} from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9FvCxOBC_tx2FnBudS6LrIFC1IeqA6xM",
  authDomain: "hundeklubben-992a1.firebaseapp.com",
  projectId: "hundeklubben-992a1",
  storageBucket: "hundeklubben-992a1.firebasestorage.app",
  messagingSenderId: "241216948265",
  appId: "1:241216948265:web:52e3c4e14f7290d8427438"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

/* === UI === */
/* == UI - DOM-ELEMENTER == */
const loggedOutView = document.querySelector<HTMLDivElement>("#logged-out-view")
const loggedInView = document.querySelector<HTMLDivElement>("#logged-in-view")

const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")
const signInBtn = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")

/* == UI - HENDELSESLYTTERE == */
signInBtn?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)



/* === HOVEDPROGRAM / KJØREKODE === */

showLoggedOutView()



/* === FUNKSJONER === */

/* == AUTENTISERINGSFUNKSJONER == */
async function authSignInWithEmail() {
  const email = emailInput!.value
  const password = passwordInput!.value
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log(userCredential.user)
    })
    .catch((error) => {
      console.log(error.message)
      alert(error.message)
    });
}

function authRegisterWithEmail() {
  const email = emailInput!.value
  const password = passwordInput!.value
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log(userCredential.user)
      showLoggedInView()
    })
    .catch((error) => {
      console.error(error.message)
      alert(error.message)
    });
}





/* == UI-FUNKSJONER == */
function showLoggedOutView() {
  if (loggedOutView) {
    loggedOutView.style.display = "flex"
  }
  if (loggedInView) {
    loggedInView.style.display = "none"
  }
}


function showLoggedInView() {
  if (loggedOutView) {
    loggedOutView.style.display = "none"
  }
  if (loggedInView) {
    loggedInView.style.display = "flex"
  }
}



