const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const roleInput = document.getElementById("role");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const roleError = document.getElementById("roleError");

/* ---------------- Utilities ---------------- */

function showError(element, message) {
    element.textContent = message;
    element.classList.remove("hidden");
}

function hideError(element) {
    element.textContent = "";
    element.classList.add("hidden");
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------------- Field Validations ---------------- */

function validateName() {
    if (!nameInput.value.trim()) {
        showError(nameError, "Full name is required");
        return false;
    }
    hideError(nameError);
    return true;
}

function validateEmail() {
    if (!emailInput.value.trim()) {
        showError(emailError, "Email is required");
        return false;
    }
    if (!isValidEmail(emailInput.value)) {
        showError(emailError, "Enter a valid email address");
        return false;
    }
    hideError(emailError);
    return true;
}

function validatePassword() {
    if (!passwordInput.value.trim()) {
        showError(passwordError, "Password is required");
        return false;
    }
    if (passwordInput.value.length < 6) {
        showError(passwordError, "Password must be at least 6 characters");
        return false;
    }
    hideError(passwordError);
    return true;
}

function validateConfirmPassword() {
    if (!confirmPasswordInput.value.trim()) {
        showError(confirmPasswordError, "Confirm your password");
        return false;
    }
    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordError, "Passwords do not match");
        return false;
    }
    hideError(confirmPasswordError);
    return true;
}

function validateRole() {
    if (!roleInput.value) {
        showError(roleError, "Please select a role");
        return false;
    }
    hideError(roleError);
    return true;
}

/* ---------------- Blur Events ---------------- */

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);
roleInput.addEventListener("blur", validateRole);

/* ---------------- Submit Event ---------------- */

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFormValid =
        validateName() &
        validateEmail() &
        validatePassword() &
        validateConfirmPassword() &
        validateRole();

    if (isFormValid) {
        const registerPayload = {
            name: nameInput.value,
            email: emailInput.value,
            password: passwordInput.value,
            role: roleInput.value
        };

        console.log("Registration Payload:", registerPayload);
        alert("Registration successful (all validations passed)");

        // TODO: API call
    }
});
