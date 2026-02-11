let correctPassword = "1234";
let userPassword;
let attempts = 0;

while (attempts < 3) {

    userPassword = prompt("Enter Password:");

    if (userPassword === correctPassword) {
        alert("Login Successful!");
        break;
    } else {
        alert("Wrong Password");
    }

    attempts++;
}

if (attempts === 3) {
    alert("Account Locked!");
}
