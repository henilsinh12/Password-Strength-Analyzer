function checkPassword() {

    let password = document.getElementById("password").value;
    let result = document.getElementById("result");

    let score = 0;

    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@#$%^&*()_+=!]/.test(password)) score++;

    if (score <= 2) {
        result.innerHTML = "Weak Password ❌";
        result.className = "weak";
    }
    else if (score == 3 || score == 4) {
        result.innerHTML = "Medium Password ⚠";
        result.className = "medium";
    }
    else {
        result.innerHTML = "Strong Password ✅";
        result.className = "strong";
    }
}
