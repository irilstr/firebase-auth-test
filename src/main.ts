/* === IMPORT === */

import './style.css'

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
function authSignInWithEmail() {
  console.log("Signed in with email!")
}

function authRegisterWithEmail() {
  console.log("Registered with email!")
}


/* == UI-FUNKSJONER == */
function showLoggedOutView(){
  if(loggedOutView) {
    loggedOutView.style.display = "flex"
  }
  if(loggedInView) {
    loggedInView.style.display = "none"
  }
}


function showLoggedInView(){
  if(loggedOutView) {
    loggedOutView.style.display = "none"
  }
  if(loggedInView) {
    loggedInView.style.display = "flex"
  }
}