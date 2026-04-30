function goToLogin() {
    window.location.href = 'login.html';
}

function goToSignup() {
    window.location.href = 'signup.html';
}

function handleSignup(event) {
    event.preventDefault();

    // get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;

    // create user object
    const newUser = {
        name: name,
        email: email,
        password: password,
        agreedToTerms: terms
    };

    // save to LocalStorage (as a list of users)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
    window.location.href = 'login.html';
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // get users from LocalStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // find matching user
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // save login session
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert(`${user.name}님, 환영합니다!`);
        window.location.href = 'dashboard.html';
    } else {
        alert('이메일 또는 비밀번호가 올바르지 않습니다.');
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function checkLogin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('로그인이 필요합니다.');
        window.location.href = 'login.html';
    } else {
        const user = JSON.parse(currentUser);
        const nameElement = document.getElementById('userName');
        if (nameElement) {
            nameElement.textContent = user.name;
        }
    }
}
