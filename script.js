// Save name & birthdate to localStorage and redirect
function saveData(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const birthdate = document.getElementById("birthdate").value;

    localStorage.setItem("userName", name);
    localStorage.setItem("userBirthdate", birthdate);

    window.location.href = "generate.html";
}

// Generate password using inputs + randomness
function generatePassword() {
    const name = localStorage.getItem("userName") || "User";
    const birthdate = localStorage.getItem("userBirthdate") || "2000-01-01";

    const randomChars = "!@#$%^&*()_+1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let password = "";

    // Use part of name + year from birthdate
    const birthYear = birthdate.split("-")[0];
    password += name.substring(0, 3); // first 3 letters of name
    password += birthYear;

    // Add random characters
    for (let i = 0; i < 5; i++) {
        password += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
    }

    document.getElementById("password").value = password;
}

// Copy to clipboard
function copyPassword() {
    const pwd = document.getElementById("password");
    pwd.select();
    document.execCommand("copy");
    alert("Password copied!");
}

// Run password generation only on generate.html
if (window.location.pathname.includes("generate.html")) {
    window.onload = generatePassword;
}
