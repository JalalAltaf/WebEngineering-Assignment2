const form = document.getElementById("registerForm");
const submitBtn = document.getElementById("submitBtn");
const summary = document.getElementById("summary");

function showError(id, message) {
    const field = document.getElementById(id);
    let error = field.parentNode.querySelector(".error");

    if (!error) {
        error = document.createElement("div");
        error.classList.add("error");
        field.parentNode.appendChild(error);
    }
    error.textContent = message;
}

function clearError(id) {
    const field = document.getElementById(id);
    const error = field.parentNode.querySelector(".error");
    if (error) error.textContent = "";
}

function validateForm() {
    let valid = true;

    if (fname.value.length < 5) {
        showError("fname", "Minimum 5 characters required");
        valid = false;
    } else clearError("fname");

    if (!email.value.includes("@")) {
        showError("email", "Email must contain @");
        valid = false;
    } else clearError("email");

    if (!(/[A-Z]/.test(password.value) && password.value.length >= 8)) {
        showError("password", "8 characters & 1 uppercase required");
        valid = false;
    } else clearError("password");

    if (confirmPassword.value !== password.value) {
        showError("confirmPassword", "Passwords do not match");
        valid = false;
    } else clearError("confirmPassword");

    if (!document.querySelector('input[name="gender"]:checked')) {
        valid = false;
    }

    if (country.value === "") {
        showError("country", "Please select country");
        valid = false;
    } else clearError("country");

    if (!terms.checked) valid = false;

    submitBtn.disabled = !valid;
    return valid;
}

document.addEventListener("input", validateForm);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
        summary.innerHTML = "<h3>Registration Summary</h3>";

        const data = [
            `Name: ${fname.value} ${lname.value}`,
            `Email: ${email.value}`,
            `Gender: ${document.querySelector('input[name="gender"]:checked').value}`,
            `Country: ${country.value}`
        ];

        data.forEach(text => {
            const p = document.createElement("p");
            p.textContent = text;
            summary.appendChild(p);
        });

        summary.style.display = "block";
    }
});
