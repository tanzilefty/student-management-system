window.onload = () => setTimeout(() => document.getElementById('loader-wrapper').classList.add('loader-hidden'), 600);

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;

    // Standard Credentials
    if(u === "admin" && p === "12345") {
        sessionStorage.setItem('isLoggedIn', 'true');
        window.location.href = "upload.html";
    } else {
        const err = document.getElementById('error-msg');
        err.style.display = "block";
        setTimeout(() => err.style.display = "none", 3000);
    }
});