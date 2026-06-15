// Demo student data
const students = {
    "IT001": { password: "pass123", name: "ABHISHEK S" },
    "IT002": { password: "pass456", name: "DESHANIA M" }
};

function switchTab(type) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('regNo').placeholder =
        type === 'admin' ? 'Admin ID' : 'IT001';
}

function handleLogin() {
    const reg = document.getElementById('regNo').value.trim();
    const pass = document.getElementById('password').value.trim();

    if (students[reg] && students[reg].password === pass) {
        localStorage.setItem('loggedStudent', reg);
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials! Try IT001 / pass123');
    }
}