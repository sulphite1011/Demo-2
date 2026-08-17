// Create floating hearts background
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    const symbols = ['💕', '💗', '🩷', '♥', '💖', '🌸'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        heart.style.fontSize = (Math.random() * 12 + 10) + 'px';
        container.appendChild(heart);
    }
}

// Show a specific screen
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const target = document.getElementById(screenId);
    target.classList.add('active');
}

// Toggle play button text
function togglePlay() {
    const btn = document.querySelector('.play-btn');
    if (btn.textContent === '▶') {
        btn.textContent = '⏸';
        document.querySelector('.vinyl-record').style.animationPlayState = 'running';
    } else {
        btn.textContent = '▶';
        document.querySelector('.vinyl-record').style.animationPlayState = 'paused';
    }
}

// Open gift
function openGift(giftNumber) {
    const messages = [
        "You are my greatest gift! Every moment with you is a treasure I hold close to my heart. 💖",
        "A lifetime of hugs and kisses, just for you! You make every day brighter. 🤗💕",
        "My promise to always love you, support you, and be your biggest cheerleader! 🌟❤️"
    ];
    
    document.getElementById('giftMessage').textContent = messages[giftNumber - 1];
    showScreen('giftRevealScreen');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    
    // Pause vinyl initially
    setTimeout(() => {
        const vinyl = document.querySelector('.vinyl-record');
        if (vinyl) {
            vinyl.style.animationPlayState = 'paused';
        }
    }, 100);
});
