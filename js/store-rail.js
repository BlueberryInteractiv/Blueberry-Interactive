const spotlights = [
    {
        tag: 'PRE-ALPHA v0.1 // GODOT 4',
        title: 'AIRSOFT // ZERO',
        desc: 'Tactical 6mm airsoft combat where sound is a weapon. Lean tight angles, tune your replica, call your hits, and control CQB arenas from silent flanks to speedsoft pushes.',
        cta: 'Play Free Alpha',
        link: 'https://itch.io'
    },
    {
        tag: 'CORE MECHANIC // ACOUSTICS',
        title: 'SOUND IS YOUR RADAR',
        desc: 'Crouch-walk at a silent 4m radius, fire suppressed AEG bursts at 18m, or snap loud 35m CO2 shots. Every propellant and suppressor changes how enemies track you.',
        cta: 'Join Alpha Queue',
        link: 'pages/account.html'
    },
    {
        tag: 'CORE MECHANIC // BALLISTICS',
        title: '6MM HOP-UP & LEANING',
        desc: 'Slice corners with R6-inspired Q/E leaning and master realistic 6mm BB backspin trajectories tuned for tight indoor CQB killhouses and outdoor fields.',
        cta: 'See Development Phases',
        link: 'pages/roadmap.html'
    },
    {
        tag: 'AUTHENTIC RULESET // MILSIM & SPEEDSOFT',
        title: 'CALL YOUR HITS & MEDIC TAP-IN',
        desc: 'Get tagged and drop to one knee calling "HIT!". Teammates can hold a 10-second medic revive or you can respawn at staging after 15 seconds.',
        cta: 'Support Development',
        link: 'pages/support.html'
    }
];

function switchSpotlight(idx, btn) {
    if (typeof playTacticalSFX === 'function') playTacticalSFX('click');
    document.querySelectorAll('.rail-item').forEach(el => el.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const banner = document.getElementById('hero-banner');
    const item = spotlights[idx];
    if (!banner || !item) return;

    banner.style.opacity = '0.35';
    setTimeout(() => {
        document.getElementById('banner-tag').textContent = item.tag;
        document.getElementById('banner-title').textContent = item.title;
        document.getElementById('banner-desc').textContent = item.desc;
        const cta = document.getElementById('banner-btn');
        cta.textContent = item.cta;
        cta.href = item.link;
        banner.style.opacity = '1';
    }, 150);
}

const saved = JSON.parse(localStorage.getItem('blueberry_account'));
const navUser = document.getElementById('nav-user-text');
if (saved && saved.loggedIn && navUser) {
    navUser.textContent = saved.callsign || saved.gmail.split('@')[0];
}
