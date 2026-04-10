// ==========================================
// KARVI GIFTS - LOGIN FUNCTIONALITY
// ==========================================

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email')?.value?.trim();
    const password = document.getElementById('login-password')?.value?.trim();

    if (!email || !password) {
        alert('Please fill the email and password');
        return;
    }

    const users = JSON.parse(localStorage.getItem('karviUsers')) || [];
    const matchedUser = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!matchedUser) {
        alert('Invalid email or password');
        return;
    }

    saveUser(matchedUser);
    checkLoginStatus();
    showNotification('Login successful! Welcome back ' + matchedUser.name.split(' ')[0] + '!');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 700);
}