let form = document.querySelector("#loginForm");

let email = document.querySelector("#email");
let password = document.querySelector("#password");

let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");
let successMessage = document.querySelector("#successMessage");


let emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

form.addEventListener("submit", function(event) {
    event.preventDefault();


    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    let emailans = emailRegex.test(email.value.trim());
    let passwordans = passwordRegex.test(password.value);

    let isValid = true;

    
    if (!emailans) {

        emailError.textContent = "Please enter a valid Gmail address.";
        emailError.style.display = "block";

        isValid = false;
    }

  
    if (!passwordans) {

        passwordError.textContent = "Password must contain 8 characters, uppercase, lowercase, number and special character.";

        passwordError.style.display = "block";

        isValid = false;
    }

  
    if (isValid) {

        successMessage.textContent = "Login Successfully!";
        successMessage.style.color = "green";

        email.value = "";
        password.value = "";
    }

});
email.addEventListener("input", function() {

    emailError.textContent = "";
    successMessage.textContent = "";

});
password.addEventListener("input", function() {

    passwordError.textContent = "";
    successMessage.textContent = "";

});