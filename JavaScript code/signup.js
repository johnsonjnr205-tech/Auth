"use strict";

// =====================================
// 1. SIGNUP PAGE ELEMENTS
// =====================================

const signupForm = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

// Minimum password length
const MIN_PASSWORD_LENGTH = 8;

// Simple email pattern: text, @, text, dot, text
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Turn off the browser's own popups so our messages show on the page
signupForm.noValidate = true;

// Create the message area below the form
const messageBox = document.createElement("p");
messageBox.className = "login-message";
messageBox.setAttribute("aria-live", "polite");
signupForm.insertAdjacentElement("afterend", messageBox);


// =====================================
// 2. PASSWORD VISIBILITY (BOTH FIELDS)
// =====================================

// Find the crossed-eye and open-eye icons for one input
function getIconsFor(targetId) {
    const offIcon = document.querySelector(`.eye-off-icon[data-target="${targetId}"]`);
    const onIcon = document.querySelector(`.eye-icon[data-target="${targetId}"]`);
    return { offIcon, onIcon };
}

// Starting state for each field: hidden password, crossed-eye visible
function setStartState(targetId) {
    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    input.type = "password";
    offIcon.removeAttribute("hidden");
    onIcon.setAttribute("hidden", "");
}

// Switch one field between hidden and visible
function togglePassword(targetId) {
    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    // true when the password is currently hidden
    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";

    // If the password is now showing, hide the crossed-eye and show the open-eye
    offIcon.toggleAttribute("hidden", isHidden);
    onIcon.toggleAttribute("hidden", !isHidden);
}

setStartState("password");
setStartState("confirm-password");

// Connect every eye icon to its own input
const allEyeIcons = document.querySelectorAll(".password-toggle");

allEyeIcons.forEach(function (icon) {

    // Mouse / touch clicks
    icon.addEventListener("click", function () {
        togglePassword(icon.dataset.target);
    });

    // Keyboard (Enter or Space)
    icon.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            togglePassword(icon.dataset.target);
        }
    });

});


// =====================================
// 3. FEEDBACK MESSAGES
// =====================================

function showMessage(text) {
    messageBox.textContent = text;
}

function clearMessage() {
    messageBox.textContent = "";
}

// Clear the message when the user starts typing again
nameInput.addEventListener("input", clearMessage);
emailInput.addEventListener("input", clearMessage);
passwordInput.addEventListener("input", clearMessage);
confirmPasswordInput.addEventListener("input", clearMessage);


// =====================================
// 4. VALIDATION HELPERS
// =====================================

function isValidEmail(email) {
    return EMAIL_PATTERN.test(email);
}

// Returns a message describing the first password rule that fails, or null if the password is strong enough
function getPasswordProblem(password) {

    if (password.length < MIN_PASSWORD_LENGTH) {
        return "Your password must be at least " + MIN_PASSWORD_LENGTH + " characters long.";
    }

    if (!/[A-Z]/.test(password)) {
        return "Your password must include at least one capital letter (A to Z).";
    }

    if (!/[0-9]/.test(password)) {
        return "Your password must include at least one number (0 to 9).";
    }

    // Any character that is not a letter, a number or a space
    if (!/[^A-Za-z0-9\s]/.test(password)) {
        return "Your password must include at least one special character, such as ! @ # $ %.";
    }

    return null;
}


// =====================================
// 5. SIGNUP FORM SUBMISSION
// =====================================

signupForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Remove extra spaces from the text fields
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Keep the cleaned values in the inputs
    nameInput.value = fullName;
    emailInput.value = email;

    clearMessage();

    // 1. Required fields
    if (fullName === "" || email === "" || password === "" || confirmPassword === "") {
        showMessage("Please fill in all the fields.");
        return;
    }

    // 2. Name length
    if (fullName.length < 2) {
        showMessage("Please enter your full name.");
        nameInput.focus();
        return;
    }

    // 3. Email format
    if (!isValidEmail(email)) {
        showMessage("Please enter a valid email address, for example name@example.com.");
        emailInput.focus();
        return;
    }

    // 4. Password strength (length, capital letter, number, special character)
    const passwordProblem = getPasswordProblem(password);

    if (passwordProblem) {
        showMessage(passwordProblem);
        passwordInput.focus();
        return;
    }

    // 5. Passwords must match
    if (password !== confirmPassword) {
        showMessage("The passwords do not match. Please check and try again.");
        confirmPasswordInput.focus();
        return;
    }

    // All checks passed. Backend account creation is not connected yet.
    console.log("Signup details validated for:", email);

    showMessage("Your account details are valid. Backend account creation is not connected yet.");

});