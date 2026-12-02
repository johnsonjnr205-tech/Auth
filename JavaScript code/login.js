"use strict";

// =====================================
// 1. LOGIN PAGE ELEMENTS
// =====================================

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberMe = document.getElementById("remember-me");
const eyeOffIcon = document.querySelector(".eye-off-icon");
const eyeIcon = document.querySelector(".eye-icon");

// The name used to save the email in the browser
const REMEMBER_KEY = "authPack_rememberedEmail";

// Simple email pattern: text, @, text, dot, text
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Turn off the browser's own popup messages so our messages show on the page
loginForm.noValidate = true;

// Create the message area below the form (uses the .login-message style in your CSS)
const messageBox = document.createElement("p");
messageBox.className = "login-message";
messageBox.setAttribute("aria-live", "polite");
loginForm.insertAdjacentElement("afterend", messageBox);


// =====================================
// 2. PASSWORD VISIBILITY
// =====================================

// Starting state: password hidden, crossed-eye visible, open-eye hidden
passwordInput.type = "password";
eyeOffIcon.removeAttribute("hidden");
eyeIcon.setAttribute("hidden", "");

function togglePassword() {

    // true when the password is currently hidden
    const isHidden = passwordInput.type === "password";

    // Switch the input type
    passwordInput.type = isHidden ? "text" : "password";

    // If the password is now showing, hide the crossed-eye and show the open-eye
    eyeOffIcon.toggleAttribute("hidden", isHidden);
    eyeIcon.toggleAttribute("hidden", !isHidden);
}

// Mouse / touch clicks
eyeOffIcon.addEventListener("click", togglePassword);
eyeIcon.addEventListener("click", togglePassword);

// Keyboard (Enter or Space)
function handleIconKeyboard(event) {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        togglePassword();
    }

}

eyeOffIcon.addEventListener("keydown", handleIconKeyboard);
eyeIcon.addEventListener("keydown", handleIconKeyboard);


// =====================================
// 3. FEEDBACK MESSAGES
// =====================================

function showMessage(text) {
    messageBox.textContent = text;
}

function clearMessage() {
    messageBox.textContent = "";
}

// Clear the message as soon as the user starts typing again
emailInput.addEventListener("input", clearMessage);
passwordInput.addEventListener("input", clearMessage);


// =====================================
// 4. EMAIL VALIDATION
// =====================================

function isValidEmail(email) {
    return EMAIL_PATTERN.test(email);
}


// =====================================
// 5. REMEMBER ME
// =====================================

// When the page opens, fill in the saved email if there is one
function loadRememberedEmail() {

    const savedEmail = localStorage.getItem(REMEMBER_KEY);

    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }

}

// Save the email only if the box is ticked. The password is never saved.
function saveOrForgetEmail(email) {

    if (rememberMe.checked) {
        localStorage.setItem(REMEMBER_KEY, email);
    } else {
        localStorage.removeItem(REMEMBER_KEY);
    }

}

loadRememberedEmail();


// =====================================
// 6. LOGIN FORM SUBMISSION
// =====================================

loginForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Remove extra spaces from the email
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    clearMessage();

    // Required-field check
    if (email === "" || password === "") {
        showMessage("Please enter your email and password.");
        return;
    }

    // Email format check
    if (!isValidEmail(email)) {
        showMessage("Please enter a valid email address, for example name@example.com.");
        emailInput.focus();
        return;
    }

    // Save or remove the remembered email
    saveOrForgetEmail(email);

    // Login details are ready (backend not connected yet)
    console.log("Login details validated for:", email);

    showMessage("Your details are valid. Backend authentication is not connected yet.");

});