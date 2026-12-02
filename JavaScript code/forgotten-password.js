"use strict";

// =====================================
// 1. FORGOTTEN PASSWORD PAGE ELEMENTS
// =====================================

const recoveryForm = document.getElementById("recovery-form");
const emailInput = document.getElementById("email");

// Simple email pattern: text, @, text, dot, text
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Turn off the browser's own popups so our messages show on the page
recoveryForm.noValidate = true;

// Create the message area below the form
const messageBox = document.createElement("p");
messageBox.className = "login-message";
messageBox.setAttribute("aria-live", "polite");
recoveryForm.insertAdjacentElement("afterend", messageBox);


// =====================================
// 2. FEEDBACK MESSAGES
// =====================================

function showMessage(text) {
    messageBox.textContent = text;
}

function clearMessage() {
    messageBox.textContent = "";
}

// Clear the message when the user starts typing again
emailInput.addEventListener("input", clearMessage);


// =====================================
// 3. VALIDATION HELPERS
// =====================================

function isValidEmail(email) {
    return EMAIL_PATTERN.test(email);
}


// =====================================
// 4. FORM SUBMISSION
// =====================================

recoveryForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Remove extra spaces from the email
    const email = emailInput.value.trim();
    emailInput.value = email;

    clearMessage();

    // 1. Required field
    if (email === "") {
        showMessage("Please enter your email address.");
        emailInput.focus();
        return;
    }

    // 2. Email format
    if (!isValidEmail(email)) {
        showMessage("Please enter a valid email address, for example name@example.com.");
        emailInput.focus();
        return;
    }

    // All checks passed. Backend reset email is not connected yet.
    console.log("Password reset requested for:", email);

    // Same message whether or not the account exists, so people cannot
    // use this page to find out which emails have accounts
    showMessage("If an account exists for this email, a password reset link will be sent.");

    emailInput.value = "";

});