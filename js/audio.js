let sfxEnabled = true;
let audioCtx = null;

function playTacticalSFX(type) {
    if (!sfxEnabled) return;
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;

    if (type === 'click') {
        playTone(520, 140, 0.045, 0.08, 'triangle', now);
    } else if (type === 'stealth') {
        playTone(110, 45, 0.14, 0.14, 'sine', now);
    } else if (type === 'aeg') {
        for (let i = 0; i < 3; i++) {
            playTone(240, 95, 0.045, 0.1, 'sawtooth', now + i * 0.065);
        }
    } else if (type === 'co2') {
        playTone(680, 55, 0.16, 0.16, 'square', now);
    }
}

function playTone(startFreq, endFreq, duration, volume, wave, startTime) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
}

function toggleSFX() {
    sfxEnabled = !sfxEnabled;
    const btn = document.getElementById('sfx-btn');
    if (btn) {
        btn.textContent = sfxEnabled ? 'SFX // ON' : 'SFX // OFF';
        btn.classList.toggle('sound-on', sfxEnabled);
    }
    if (sfxEnabled) playTacticalSFX('click');
}
