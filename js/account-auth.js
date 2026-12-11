function renderAccountState() {
    const saved = JSON.parse(localStorage.getItem('blueberry_account'));
    const form = document.getElementById('login-form');
    const panel = document.getElementById('signed-in-panel');
    const navUser = document.getElementById('nav-user-text');

    if (saved && saved.loggedIn) {
        const display = saved.callsign || saved.gmail.split('@')[0];
        if (navUser) navUser.textContent = display;
        form.style.display = 'none';
        panel.style.display = 'block';
        document.getElementById('auth-heading').textContent = 'OPERATOR PROFILE';
        document.getElementById('active-callsign').textContent = display;
        document.getElementById('active-style').textContent = saved.playstyle || 'Ghost Flanker (Stealth)';
        document.getElementById('active-email').textContent = saved.gmail;
    } else {
        if (navUser) navUser.textContent = 'Blueberry ID';
        form.style.display = 'block';
        panel.style.display = 'none';
        document.getElementById('auth-heading').textContent = 'CREATE OPERATOR ID';
    }
}

function handleSaveProfile(e) {
    e.preventDefault();
    const callsign = document.getElementById('callsign-input').value.trim();
    const email = document.getElementById('email-input').value.trim();
    const playstyle = document.getElementById('style-input').value;
    if (!email) return;

    localStorage.setItem('blueberry_account', JSON.stringify({
        callsign, gmail: email, playstyle, loggedIn: true, alphaQueued: true
    }));
    renderAccountState();
}

function openEditProfile() {
    const saved = JSON.parse(localStorage.getItem('blueberry_account')) || {};
    document.getElementById('callsign-input').value = saved.callsign || '';
    document.getElementById('email-input').value = saved.gmail || '';
    if (saved.playstyle) document.getElementById('style-input').value = saved.playstyle;

    document.getElementById('signed-in-panel').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('auth-heading').textContent = 'EDIT OPERATOR PROFILE';
}

function handleSignOut() {
    localStorage.removeItem('blueberry_account');
    renderAccountState();
}

renderAccountState();
