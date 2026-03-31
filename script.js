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

function login () {
    const inputUsername = document.getElementById("input-1").value;
    const inputPassword = document.getElementById("input-2").value;


    const username = "admin";
    const password = "123";

    localStorage.setItem("logim",JSON.stringify({
        username: "admin",
        password: "123"
    }));

    if (inputUsername === "" || inputPassword === "" ) {
        alert("kolom wajib di isi");
    }


    if(inputUsername === username &&  inputPassword === password) {
        event.preventDefault();
        console.log("login berhasil, redirect..");
        localStorage.setItem("login", "true");
        window.location.href  = "dashboard.html";
    } else {
        alert("login gagal");
    }
}