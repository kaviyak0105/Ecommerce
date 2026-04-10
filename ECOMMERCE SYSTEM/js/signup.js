// ==========================================
// KARVI GIFTS - SIGNUP FUNCTIONALITY
// ==========================================

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signup-name')?.value?.trim();
    const email = document.getElementById('signup-email')?.value?.trim();
    const password = document.getElementById('signup-password')?.value?.trim();
    const confirmPassword = document.getElementById('signup-confirm')?.value?.trim();

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    const users = JSON.parse(localStorage.getItem('karviUsers')) || [];
    const emailExists = users.some(
        u => u.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
        alert('User already exists. Please login.');
        toggleAuthForm('login');
        return;
    }

    const newUser = {
        id: 'USR-' + Date.now(),
        name: name,
        email: email,
        password: password,
        signupDate: new Date().toLocaleString()
    };

    users.push(newUser);
    localStorage.setItem('karviUsers', JSON.stringify(users));

    saveUser(newUser);
    checkLoginStatus();
    showNotification('Welcome to Karvi Gifts, ' + name.split(' ')[0] + '!');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 700);
}