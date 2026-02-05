const form = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const roleInput = document.getElementById("role");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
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

function validateRole() {
    if (!roleInput.value) {
        showError(roleError, "Please select a role");
        return false;
    }
    hideError(roleError);
    return true;
}

/* ---------------- Blur Events ---------------- */

emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
roleInput.addEventListener("blur", validateRole);

/* ---------------- Submit Event ---------------- */

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFormValid =
        validateEmail() &
        validatePassword() &
        validateRole();

    if (isFormValid) {
        const loginPayload = {
            email: emailInput.value,
            password: passwordInput.value,
            role: roleInput.value
        };

        console.log("Login Payload:", loginPayload);
        alert("Login successful (all validations passed)");

        // TODO: backend API call
    }
});
