let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let togglePassword = document.querySelector("#toggle-password");
let strengthText = document.querySelector("#strength-text");
let passwordConfirm = document.querySelector("#password-confirm");
let terms = document.querySelector("#terms");
let submitButton = document.querySelector("#submit-button");

let usernameError = document.querySelector("#username-error");
let emailError = document.querySelector("#email-error");
let passwordError = document.querySelector("#password-error");
let confirmError = document.querySelector("#confirm-error");
let termsError = document.querySelector("#terms-error");
let submitError = document.querySelector("#submit-error");

function submitPress() {
    let usernameContent = username.textContent;
    let emailContent = email.textContent;
    let passwordContent = password.textContent;
    let passwordConfirmContent = passwordConfirm.textContent;

    if (usernameContent === "") {
        let usernameErrorText = "Поле ім'я не може бути пустим!";
        let errorElement = document.createElement();
        errorElement.textContent = usernameErrorText;
        usernameError.append(errorElement);
        setTimeout(() => {usernameError.remove(errorElement);}, 2000);
    }
    if (emailContent === "") {
        let emailErrorText = "Поле пошти не може бути пустим!";

    }
    else if (!emailContent.includes("@") || !emailContent.includes(".")) {
        let emailErrorText = "Помилка! Перевірте вашу пошту ще раз."
    }
    if (passwordContent === "") {
        let passwordErrorText = "Поле паролю не може бути пустим!";
    }
    if (passwordConfirmContent === "") {
        let passwordConfirmErrorText = "Поле повторного паролю не може бути пустим!";
    }


};

submitButton.addEventListener(submitPress);