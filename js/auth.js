/* ==========================
   Signup Authentication
========================== */

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        if (username.length < 3) {

            alert("Username must be at least 3 characters.");

            return;

        }

        if (!email.includes("@")) {

            alert("Enter a valid email.");

            return;

        }

        if (password.length < 6) {

            alert("Password must be at least 6 characters.");

            return;

        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;

        }

        const user = {

            username: username,
            email: email,
            password: password

        };

        localStorage.setItem("vibewavesUser", JSON.stringify(user));

        alert("Account Created Successfully!");

        window.location.href = "login.html";

    });

}

/* ==========================
   Login Authentication
========================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();

        const password = document.getElementById("loginPassword").value;

        const savedUser = JSON.parse(localStorage.getItem("vibewavesUser"));

        if (!savedUser) {

            alert("No account found. Please Sign Up first.");

            return;

        }

        if (

            email === savedUser.email &&

            password === savedUser.password

        ) {

            alert("Login Successful!");

            window.location.href = "home.html";

        }

        else {

            alert("Invalid Email or Password!");

        }

    });

}