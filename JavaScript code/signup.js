
"use strict";

import { supabase } from "./supabase.js";

// =====================================
// 1. SIGNUP PAGE ELEMENTS
// =====================================

const signupForm = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const submitButton = signupForm.querySelector(
    'button[type="submit"]'
);

const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

signupForm.noValidate = true;

const messageBox = document.createElement("p");
messageBox.className = "login-message";
messageBox.setAttribute("aria-live", "polite");

signupForm.insertAdjacentElement("afterend", messageBox);


// =====================================
// 2. PASSWORD VISIBILITY
// =====================================

function getIconsFor(targetId) {
    const offIcon = document.querySelector(
        `.eye-off-icon[data-target="${targetId}"]`
    );

    const onIcon = document.querySelector(
        `.eye-icon[data-target="${targetId}"]`
    );

    return { offIcon, onIcon };
}

function setStartState(targetId) {
    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    input.type = "password";
    offIcon.removeAttribute("hidden");
    onIcon.setAttribute("hidden", "");
}

function togglePassword(targetId) {
    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";

    offIcon.toggleAttribute("hidden", isHidden);
    onIcon.toggleAttribute("hidden", !isHidden);
}

setStartState("password");
setStartState("confirm-password");

document.querySelectorAll(".password-toggle").forEach(icon => {

    icon.addEventListener("click", () => {
        togglePassword(icon.dataset.target);
    });

    icon.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            togglePassword(icon.dataset.target);
        }
    });

});


// =====================================
// 3. FEEDBACK MESSAGES
// =====================================

function showMessage(message) {
    messageBox.textContent = message;
}

function clearMessage() {
    messageBox.textContent = "";
}

[
    nameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput
].forEach(input => {
    input.addEventListener("input", clearMessage);
});


// =====================================
// 4. VALIDATION
// =====================================

function isValidEmail(email) {
    return EMAIL_PATTERN.test(email);
}

function getPasswordProblem(password) {

    if (password.length < MIN_PASSWORD_LENGTH) {
        return "Your password must be at least 8 characters long.";
    }

    if (!/[A-Z]/.test(password)) {
        return "Your password must include a capital letter.";
    }

    if (!/[0-9]/.test(password)) {
        return "Your password must include a number.";
    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {
        return "Your password must include a special character.";
    }

    return null;
}


// =====================================
// 5. SUPABASE REGISTRATION
// =====================================

signupForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (submitButton.disabled) return;

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    nameInput.value = fullName;
    emailInput.value = email;

    clearMessage();

    // Required fields
    if (!fullName || !email || !password || !confirmPassword) {
        showMessage("Please fill in all the fields.");
        return;
    }

    // Name validation
    if (fullName.length < 2) {
        showMessage("Please enter your full name.");
        nameInput.focus();
        return;
    }

    // Email validation
    if (!isValidEmail(email)) {
        showMessage("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    // Password validation
    const passwordProblem = getPasswordProblem(password);

    if (passwordProblem) {
        showMessage(passwordProblem);
        passwordInput.focus();
        return;
    }

    // Confirm password
    if (password !== confirmPassword) {
        showMessage("The passwords do not match.");
        confirmPasswordInput.focus();
        return;
    }

    // Disable button while registering
    submitButton.disabled = true;
    submitButton.textContent = "Creating Account...";

    try {

        const { data, error } = await supabase.auth.signUp({

            email: email,
            password: password,

            options: {
                data: {
                    full_name: fullName
                }
            }

        });

        if (error) {
            throw error;
        }

        if (data.session) {

            showMessage(
                "Your account has been created successfully!"
            );

        } else {

            showMessage(
                "Registration successful! Please check your email to confirm your account."
            );

        }

        signupForm.reset();

    } catch (error) {

        console.error("Signup error:", error);

        showMessage(
            error.message || "Registration failed. Please try again."
        );

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Create Account";

    }

});
