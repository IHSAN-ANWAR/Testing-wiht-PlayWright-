document.querySelector(".btn").addEventListener('click', (e) => {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmpassword").value;

    const fullnameRegex = /^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/;
    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    document.querySelectorAll('.error').forEach(element => {
        element.textContent = "";
    });

    let isValid = true;

    if (!fullnameRegex.test(fullname)) {
        document.getElementById("fullnameerror").textContent = "Enter a valid username!";
        isValid = false;
    }

    if (!usernameRegex.test(username)) {
        document.getElementById("usernameerror").textContent = "Enter a valid username";
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        document.getElementById("emailerror").textContent = " Enter a valid email and email must be have @ sign";
        isValid = false;
    }

    if (!passwordRegex.test(password)) {
        document.getElementById("passworderror").textContent = "Enter the strong password minimum 8 character";
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("confirmpassworderror").textContent = " Password is not match";
        isValid = false;
    }

    if (isValid) {
        let userData = [];
        let form = document.querySelectorAll("input-container");
        Array.from(form).forEach(element => userData.push(element.value));
        Array.from(form).forEach(element => { element.value = ""; });
        alert("Registeration Successfully");
    }
});
