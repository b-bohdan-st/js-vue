let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let togglePassword = document.querySelector("#toggle-password");
let strengthText = document.querySelector("#strength-text");
let passwordConfirm = document.querySelector("#password-confirm");
let terms = document.querySelector("#terms");
let submitButton = document.querySelector("#submit-button");
const strengthBar = document.querySelector(".strength-bar");

let usernameError = document.querySelector("#username-error");
let emailError = document.querySelector("#email-error");
let passwordError = document.querySelector("#password-error");
let confirmError = document.querySelector("#confirm-error");
let termsError = document.querySelector("#terms-error");
let submitError = document.querySelector("#submit-error");

let errorTimeRemove = 3000;
let isHidden = true;

function showError(errorContainer, message) {
    errorContainer.textContent = "";
    let errorElement = document.createElement("span");
    errorElement.textContent = message;
    errorContainer.append(errorElement);
    setTimeout(() => {errorElement.remove();}, errorTimeRemove);
};

function togglePassButton() {
    if (isHidden) {
        password.type = "text";
        togglePassword.textContent = "🫣";
        isHidden = false;
    } else {
        password.type = "password";
        togglePassword.textContent = "👀";
        isHidden = true;
    }
};

function submitPress() {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const passwordConfirmValue = passwordConfirm.value;
    let isValid = true;

    if (usernameValue === "") {
        showError(usernameError, "Поле ім'я не може бути пустим!");
        isValid = false;
    } else if (usernameValue.length < 2) {
        showError(usernameError, "Ім'я закоротке!");
        isValid = false;
    }
    if (emailValue === "") {
        showError(emailError, "Поле пошти не може бути пустим!");
        isValid = false;
    } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
        showError(emailError, "Помилка! Перевірте вашу пошту ще раз.");
        isValid = false;
    }
    if (passwordValue === "") {
        showError(passwordError, "Поле паролю не може бути пустим!");
        isValid = false;
    } else if (passwordValue.length < 8) {
        showError(passwordError, "Пароль закороткий!");
        isValid = false;
    }
    if (passwordConfirmValue === "") {
        showError(confirmError, "Поле повторного паролю не може бути пустим!");
        isValid = false;
    } else if (passwordValue !== passwordConfirmValue) {
        showError(confirmError, "Паролі не співпадають!");
        isValid = false;
    }
    if (!terms.checked) {
        showError(termsError, "Потрібно погодитися з умовами!");
        isValid = false;
    }
    if (isValid) {
        submitError.textContent = "";
    }
};

function checkPassword() {
    let len = password.value.length;
    strengthBar.classList.remove("weak", "medium", "good", "strong");
    if (len === 0) {
        strengthBar.style.width = "0%";
        strengthText.textContent = "Надійність паролю";
        return;
    }
    strengthBar.style.width = "";
    if (len < 4) {
        strengthBar.classList.add("weak");
        strengthText.textContent = "Надійність: слабкий";
    } else if (len < 8) {
        strengthBar.classList.add("medium");
        strengthText.textContent = "Надійність: середній";
    } else if (len < 12) {
        strengthBar.classList.add("good");
        strengthText.textContent = "Надійність: хороший";
    } else {
        strengthBar.classList.add("strong");
        strengthText.textContent = "Надійність: надійний";
    }
}

password.addEventListener("input", checkPassword);

submitButton.addEventListener("click", submitPress);
togglePassword.addEventListener("click", togglePassButton);
password.addEventListener("input", checkPassword);