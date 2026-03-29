const eyeInput = document.getElementById("eye");
const inputPassword = document.querySelector(".input-2");

eyeInput.onclick = () => {
    if(inputPassword.type == "password") {
        inputPassword.type = "text";
        eyeInput.classList.replace("fa-eye-slash", "fa-eye")

    } else {
        inputPassword.type = "password";
        eyeInput.classList.replace("fa-eye" , "fa-eye-slash");
    }
}