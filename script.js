const playground = document.getElementById('playground');
const revealButton = document.getElementById('reveal-button');
const loveLetter = document.getElementById('love-letter');
const songReveal = document.getElementById('song-reveal');
const specialSong = document.getElementById('special-song');
const flowerUpload = document.getElementById('flower-upload');
const flowerDisplay = document.getElementById('flower-display');
const meterFill = document.getElementById('meter-fill');
const message = document.getElementById('message');
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let loveLevel = 0;
let musicPlaying = true;

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = ${x}px;
    heart.style.top = ${y}px;
    playground.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}

revealButton.addEventListener('click', () => {
    loveLetter.classList.toggle('show');
    if (loveLetter.classList.contains('show')) {
        revealButton.textContent = 'Close Letter 💌';
        loveLevel = Math.min(loveLevel + 30, 100);
        meterFill.style.width = ${loveLevel}%;
        message.textContent = 'Love revealed! 💕';
    } else {
        revealButton.textContent = 'Open My Love Letter 💌';
    }
});

songReveal.addEventListener('click', () => {
    specialSong.classList.toggle('show');
    if (specialSong.classList.contains('show')) {
        songReveal.textContent = 'Close Special Song 🎶';
        loveLevel = Math.min(loveLevel + 25, 100);
        meterFill.style.width = ${loveLevel}%;
        message.textContent = 'Song unlocked! 🎶💖';
    } else {
        songReveal.textContent = 'Unlock Our Special Song 🎶';
    }
});

flowerUpload.addEventListener('change', (e) => {
    flowerDisplay.innerHTML = '';
    Array.from(e.target.files).forEach(file => {
        const img = document.createElement('img');
        img.className = 'flower-img';
        img.src = URL.createObjectURL(file);
        flowerDisplay.appendChild(img);
    });
    loveLevel = Math.min(loveLevel + 20, 100);
    meterFill.style.width = ${loveLevel}%;
    message.textContent = 'Flowers blooming! 🌸';
});

musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.src = bgMusic.src.replace('autoplay=1', 'autoplay=0');
        musicToggle.textContent = '🎵 Play Background Music';
        musicPlaying = false;
    } else {
        bgMusic.src = bgMusic.src.replace('autoplay=0', 'autoplay=1');
        musicToggle.textContent = '🎵 Pause Background Music';
        musicPlaying = true;
    }
});

playground.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
        createHeart(e.clientX, e.clientY);
        loveLevel = Math.min(loveLevel + 5, 100);
        meterFill.style.width = ${loveLevel}%;
        if (loveLevel === 100) {
            message.textContent = 'Full of love! 🎉';
        }
    }
});