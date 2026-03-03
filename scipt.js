// registration logic: validate, save, and navigate to profile
const form = document.getElementById("registration-form");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phonenumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmpassword = document.getElementById("confirmpassword").value;

    // simple client-side validation
    if (password !== confirmpassword) {
        message.textContent = "Passwords do not match.";
        message.className = "message error";
        return;
    }
    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        message.className = "message error";
        return;
    }

    const user = { fullname, phone, email, password };
    localStorage.setItem("tecnoviceuser", JSON.stringify(user));

    // redirect to profile page where information will be displayed
    window.location.href = "profile.html";
});