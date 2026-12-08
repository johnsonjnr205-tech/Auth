
"use strict";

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

// Password requirements
const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Disable default browser validation popups
signupForm.noValidate = true;

// Create feedback message area
const messageBox = document.createElement("p");

messageBox.className = "login-message";
messageBox.setAttribute("aria-live", "polite");

signupForm.insertAdjacentElement("afterend", messageBox);


// =====================================
// 2. PASSWORD VISIBILITY
// =====================================

// Get the two eye icons belonging to an input
function getIconsFor(targetId) {

    const offIcon = document.querySelector(
        `.eye-off-icon[data-target="${targetId}"]`
    );

    const onIcon = document.querySelector(
        `.eye-icon[data-target="${targetId}"]`
    );

    return { offIcon, onIcon };
}


// Set initial password visibility
function setStartState(targetId) {

    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    if (!input || !offIcon || !onIcon) {
        console.error("Password elements missing:", targetId);
        return;
    }

    input.type = "password";

    offIcon.hidden = false;
    onIcon.hidden = true;
}


// Toggle password visibility
function togglePassword(targetId) {

    const input = document.getElementById(targetId);
    const { offIcon, onIcon } = getIconsFor(targetId);

    if (!input || !offIcon || !onIcon) {
        return;
    }

    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";

    offIcon.hidden = isHidden;
    onIcon.hidden = !isHidden;
}


// Initialize both password fields
setStartState("password");
setStartState("confirm-password");


// Attach click and keyboard events to eye icons
document.querySelectorAll(".password-toggle").forEach(icon => {

    icon.addEventListener("click", function () {

        togglePassword(this.dataset.target);

    });

    icon.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            togglePassword(this.dataset.target);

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


// Clear messages when users edit fields
[
    nameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput
].forEach(input => {

    input.addEventListener("input", clearMessage);

});


// =====================================
// 4. VALIDATION HELPERS
// =====================================

function isValidEmail(email) {

    return EMAIL_PATTERN.test(email);

}


function getPasswordProblem(password) {

    if (password.length < MIN_PASSWORD_LENGTH) {

        return "Your password must be at least 8 characters long.";

    }

    if (!/[A-Z]/.test(password)) {

        return "Your password must include at least one capital letter.";

    }

    if (!/[0-9]/.test(password)) {

        return "Your password must include at least one number.";

    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {

        return "Your password must include at least one special character.";

    }

    return null;

}


// =====================================
// 5. SUPABASE REGISTRATION
// =====================================

signupForm.addEventListener("submit", async function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Prevent multiple submissions
    if (submitButton.disabled) {
        return;
    }

    // Collect form values
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Update cleaned values
    nameInput.value = fullName;
    emailInput.value = email;

    clearMessage();


    // =================================
    // VALIDATION
    // =================================

    // Required fields
    if (!fullName || !email || !password || !confirmPassword) {

        showMessage("Please fill in all the fields.");
        return;

    }


    // Full name
    if (fullName.length < 2) {

        showMessage("Please enter your full name.");

        nameInput.focus();
        return;

    }


    // Email
    if (!isValidEmail(email)) {

        showMessage("Please enter a valid email address.");

        emailInput.focus();
        return;

    }


    // Password strength
    const passwordProblem = getPasswordProblem(password);

    if (passwordProblem) {

        showMessage(passwordProblem);

        passwordInput.focus();
        return;

    }


    // Confirm password
    if (password !== confirmPassword) {

        showMessage(
            "The passwords do not match. Please check and try again."
        );

        confirmPasswordInput.focus();
        return;

    }


    // =================================
    // CREATE SUPABASE ACCOUNT
    // =================================

    submitButton.disabled = true;
    submitButton.textContent = "Creating Account...";

    try {

        showMessage("Connecting securely...");


        // Load Supabase only when registration is submitted
        const { supabase } = await import("./supabase.js");


        // Send registration request
        const { data, error } = await supabase.auth.signUp({

            email: email,

            password: password,

            options: {

                data: {

                    full_name: fullName

                }

            }

        });


        // Check for Supabase errors
        if (error) {

            throw error;

        }


        // Confirm that Supabase returned a user
        if (!data || !data.user) {

            throw new Error(
                "Registration could not be completed. Please try again."
            );

        }


        // =================================
        // REGISTRATION SUCCESS
        // =================================

        if (data.session) {

            showMessage(
                "Your account has been created successfully. You are now signed in."
            );

        } else {

            showMessage(
                "Your registration was accepted. Please check your email inbox and spam folder for the confirmation link."
            );

        }


        // Reset form after successful registration
        signupForm.reset();

        // Restore hidden password states
        setStartState("password");
        setStartState("confirm-password");


    } catch (error) {

        console.error("Supabase registration error:", error);

        showMessage(
            error.message || "Registration failed. Please try again."
        );

    } finally {

        // Restore submit button
        submitButton.disabled = false;

        submitButton.textContent = "Create Account";

    }

});
        
