const form = document.querySelector(".loginForm");
const errorBox = document.getElementById("errorBox");

form.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent default form submit

    // input fields
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const gender = document.getElementById("gender");
    const department = document.getElementById("department");

    let valid = true;

    // reset styles
    [username, password, gender, department].forEach(input => {
        input.classList.remove("input-error");
    });

    // validation checks
    if (username.value.trim() === "") {
        username.classList.add("input-error");
        valid = false;
    }

    if (password.value.trim() === "") {
        password.classList.add("input-error");
        valid = false;
    }

    if (gender.value === "Select Gender") {
        gender.classList.add("input-error");
        valid = false;
    }

    if (department.value === "Select department") {
        department.classList.add("input-error");
        valid = false;
    }

    // error visible if invalid
    if (!valid) {
        errorBox.style.display = "block";
        errorBox.textContent = "Please don't hurry!";
        return;
    }

    // all good → move to another page
    window.location.href = "index.html"; // change destination if needed
});