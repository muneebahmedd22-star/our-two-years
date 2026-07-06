// Target date: Midnight tonight (July 7, 2026)
const targetDate = new Date("July 7, 2026 00:00:00").getTime();
// Anniversary start date: July 7, 2024
const startDate = new Date("July 7, 2024 00:00:00").getTime();

// Lock Screen Countdown
function updateLockScreenCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        unlockSystem();
        return;
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("cd-hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("cd-mins").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("cd-secs").innerText = seconds.toString().padStart(2, '0');
}
const lockTimerInterval = setInterval(updateLockScreenCountdown, 1000);
updateLockScreenCountdown();

// Passcode early bypass lock verification
function verifyPasscode() {
    const pin = document.getElementById("secret-passcode").value;
    const msg = document.getElementById("bypass-msg");
    const input = document.getElementById("secret-passcode");

    if (pin === "0707") {
        clearInterval(lockTimerInterval);
        unlockSystem();
    } else {
        input.value = "";
        input.focus();
        input.style.borderColor = "#ef4444";
        msg.innerText = "Error: Nice try, Abeeha! Incorrect date code. Try again! 😂";
        msg.style.color = "#ef4444";
        
        setTimeout(() => {
            input.style.borderColor = "rgba(255,255,255,0.1)";
            msg.style.color = "#b0aebc";
        }, 1500);
    }
}

function unlockSystem() {
    const preloader = document.getElementById("preloader");
    const lockIcon = document.getElementById("lock-icon-status");
    
    lockIcon.className = "fa-solid fa-heart-circle-check pulse-icon";
    lockIcon.style.color = "#ff368a";
    
    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transform = "scale(1.1) translateY(-20px)";
        setTimeout(() => {
            preloader.style.display = "none";
            togglePlay();
        }, 800);
    }, 500);
}


// Anniversary Time Machine Live Counter (Ticking down to milliseconds)
function updateAnniversaryTicker() {
    const now = new Date().getTime();
    const diff = now - startDate;

    // Time calculations
    const ms = diff % 1000;
    const totalSeconds = Math.floor(diff / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const totalDays = Math.floor(totalHours / 24);
    
    const years = Math.floor(totalDays / 365.25);
    const days = Math.floor(totalDays % 365.25);

    const tickerEl = document.getElementById("ticking-counter");
    const msTickerEl = document.getElementById("ms-ticker");
    const heartbeatsEl = document.getElementById("live-heartbeats");

    if (tickerEl && msTickerEl) {
        tickerEl.innerText = `${years}y ${days}d ${hours}h ${minutes}m ${seconds}s`;
        msTickerEl.innerText = `.${ms.toString().padStart(3, '0')} ms`;
    }
    
    if (heartbeatsEl) {
        // Calculate heartbeats (average 72 beats per minute)
        const totalBpm = 72;
        const beats = Math.floor((diff / 60000) * totalBpm);
        heartbeatsEl.innerText = beats.toLocaleString();
    }
    
    requestAnimationFrame(updateAnniversaryTicker);
}
updateAnniversaryTicker();


// Live Clock Update
function updateClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    const now = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const day = days[now.getDay()];
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    clockEl.innerText = `${day} ${hours}:${minutes} ${ampm}`;
}
setInterval(updateClock, 1000);
updateClock();


// Canvas Heart & Sparkle Particle System
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let autoHeartRain = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, isHeart = false) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * -3 - 1;
        this.opacity = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.isHeart = isHeart || Math.random() > 0.4;
        
        const colors = ['#ff368a', '#ff73b9', '#ffd700', '#e040fb', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;

        if (this.isHeart) {
            ctx.beginPath();
            const d = this.size;
            ctx.moveTo(this.x, this.y + d / 4);
            ctx.quadraticCurveTo(this.x, this.y, this.x + d / 2, this.y);
            ctx.quadraticCurveTo(this.x + d, this.y, this.x + d, this.y + d / 3);
            ctx.quadraticCurveTo(this.x + d, this.y + (d * 2) / 3, this.x + d / 2, this.y + d);
            ctx.quadraticCurveTo(this.x, this.y + (d * 2) / 3, this.x - d / 2, this.y + d);
            ctx.quadraticCurveTo(this.x - d, this.y + (d * 2) / 3, this.x - d, this.y + d / 3);
            ctx.quadraticCurveTo(this.x - d, this.y, this.x - d / 2, this.y);
            ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + d / 4);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

window.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.25) {
        particles.push(new Particle(e.clientX, e.clientY));
    }
});

window.addEventListener('mousedown', (e) => {
    for (let i = 0; i < 15; i++) {
        const p = new Particle(e.clientX, e.clientY);
        p.speedX = Math.random() * 6 - 3;
        p.speedY = Math.random() * 6 - 3;
        particles.push(p);
    }
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (autoHeartRain && Math.random() < 0.15) {
        particles.push(new Particle(Math.random() * canvas.width, canvas.height + 10, true));
    }
    particles = particles.filter(p => p.opacity > 0);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();


// Window Management
let activeZIndex = 100;

function openWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    
    win.style.display = 'flex';
    activeZIndex++;
    win.style.zIndex = activeZIndex;
    
    if (id === 'window-letter') {
        startTypewriter();
    }
}

function closeWindow(id) {
    const win = document.getElementById(id);
    if (win) {
        win.style.display = 'none';
    }
}

function toggleMusicWidget() {
    const win = document.getElementById('window-music');
    if (win) {
        if (win.style.display === 'none' || !win.style.display) {
            openWindow('window-music');
        } else {
            closeWindow('window-music');
        }
    }
}

// Draggable Logic
document.querySelectorAll('.draggable-window').forEach(windowEl => {
    if (windowEl.classList.contains('polaroid-card')) {
        const rot = (Math.random() * 10 - 5).toFixed(1);
        windowEl.style.transform = `rotate(${rot}deg)`;
    }

    windowEl.addEventListener('mousedown', () => {
        activeZIndex++;
        windowEl.style.zIndex = activeZIndex;
    });

    const header = windowEl.querySelector('.window-header') || windowEl.querySelector('.sticky-header') || windowEl;
    
    header.addEventListener('mousedown', dragMouseDown);
    
    function dragMouseDown(e) {
        if (e.target.classList.contains('dot') || e.target.classList.contains('gallery-btn') || e.target.closest('.music-controls') || e.target.closest('.mood-slider') || e.target.id === 'secret-passcode' || e.target.closest('.coupon-card')) {
            return;
        }
        
        e.preventDefault();
        let pos3 = e.clientX;
        let pos4 = e.clientY;
        
        document.addEventListener('mouseup', closeDragElement);
        document.addEventListener('mousemove', elementDrag);
        
        function elementDrag(e) {
            e.preventDefault();
            let pos1 = pos3 - e.clientX;
            let pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            
            const newTop = windowEl.offsetTop - pos2;
            const newLeft = windowEl.offsetLeft - pos1;
            
            windowEl.style.top = newTop + "px";
            windowEl.style.left = newLeft + "px";
            windowEl.style.bottom = "auto";
            windowEl.style.right = "auto";
        }
        
        function closeDragElement() {
            document.removeEventListener('mouseup', closeDragElement);
            document.removeEventListener('mousemove', elementDrag);
        }
    }
});


// Mood Meter Controller logic
const moodSlider = document.getElementById('mood-slider');
const moodText = document.getElementById('current-mood-text');
const moodOutput = document.getElementById('mood-output-box');
let foodTimer = null;

moodSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    clearInterval(foodTimer);
    document.querySelectorAll('.floating-food').forEach(f => f.remove());
    document.body.classList.remove('angry-flash');
    autoHeartRain = false;
    
    if (val === 1) {
        moodText.innerText = "Angry 😡";
        moodText.style.color = "#ef4444";
        document.body.classList.add('angry-flash');
        moodOutput.innerText = "WARNING: System overheating. Abeeha anger levels exceeding thresholds. Deploy virtual chocolates protocol!";
    } else if (val === 2) {
        moodText.innerText = "Normal 😐";
        moodText.style.color = "#10b981";
        moodOutput.innerText = "System in balanced state. All protocols normal. Muneeb is currently safe.";
    } else if (val === 3) {
        moodText.innerText = "Hangry 🍔";
        moodText.style.color = "#f59e0b";
        moodOutput.innerText = "Abeeha is hungry! Emergency snacks stream initiated. Feed immediately.";
        
        foodTimer = setInterval(() => {
            spawnFloatingFood();
        }, 400);
    } else if (val === 4) {
        moodText.innerText = "Cute 🥰";
        moodText.style.color = "#ff368a";
        moodOutput.innerText = "WARNING: Heart levels off the charts! Infinite sparkles and magic rain unlocked.";
        autoHeartRain = true;
    }
});

function spawnFloatingFood() {
    const foods = ['🍔', '🍟', '🍕', '🍩', '🍫', '🍦'];
    const div = document.createElement('div');
    div.className = 'floating-food';
    div.innerText = foods[Math.floor(Math.random() * foods.length)];
    div.style.left = `${Math.random() * 90}vw`;
    const scale = Math.random() * 0.6 + 0.7;
    div.style.transform = `scale(${scale})`;
    document.body.appendChild(div);
    setTimeout(() => { div.remove(); }, 4000);
}


// Gallery slider
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.gallery-slide');
const counterEl = document.querySelector('.gallery-counter');

function changeSlide(direction) {
    if (slides.length === 0) return;
    slides[currentSlideIndex].classList.remove('active');
    
    currentSlideIndex += direction;
    if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
    
    slides[currentSlideIndex].classList.add('active');
    if (counterEl) {
        counterEl.innerText = `${currentSlideIndex + 1} / ${slides.length}`;
    }
}


// Letter text
const letterText = `dear abeeha,

still can't believe we've hit 2 years together. honestly, it's the best thing that ever happened to me. 

we've had our silly fights, late-night calls, and so many stupid inside jokes that only we understand. through all the daily chaos, you've been my constant support. 

i love how we can talk about absolutely anything or just sit in silence. thank you for loving me, dealing with my drama, and making my life infinitely better.

happy 2-year anniversary, my favorite human. let's keep making memories and annoying each other forever.`;

let hasTyped = false;
function startTypewriter() {
    if (hasTyped) return;
    hasTyped = true;
    
    const textEl = document.getElementById('typewriter-text');
    let index = 0;
    
    function type() {
        if (index < letterText.length) {
            textEl.innerHTML += letterText.charAt(index) === '\n' ? '<br>' : letterText.charAt(index);
            index++;
            const parchment = document.querySelector('.parchment-letter');
            if (parchment) parchment.scrollTop = parchment.scrollHeight;
            setTimeout(type, 35);
        }
    }
    type();
}


// Music controls
const audio = document.getElementById('bg-audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const progressBar = document.getElementById('progress-bar');
const discIcon = document.querySelector('.music-disc-icon');

function togglePlay() {
    if (audio.paused) {
        audio.play().then(() => {
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            discIcon.classList.add('playing');
        }).catch(err => {
            console.log("Audio play blocked by browser config:", err);
        });
    } else {
        audio.pause();
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        discIcon.classList.remove('playing');
    }
}

audio.addEventListener('timeupdate', () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
});

const progressContainer = document.querySelector('.music-progress');
if (progressContainer) {
    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    });
}


// Compliment Spammer App
const complimentsList = [
    "you look pretty today ✨",
    "please don't fight with me 🥺",
    "literally the cutest girl alive 🌸",
    "your smile is my absolute favorite thing",
    "can i get biryani today? 😂",
    "you are stuck with me forever!",
    "stop being so gorgeous, it's distracting",
    "sending you 1000 virtual hugs 🤗",
    "bestest man award goes to... me! 🏆",
    "love you more than gaming/football!"
];

function triggerCompliments() {
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            createToast();
        }, i * 180);
    }
}

function createToast() {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    const randomIndex = Math.floor(Math.random() * complimentsList.length);
    toast.innerHTML = `<i class="fa-solid fa-heart" style="color: #ff368a;"></i> ${complimentsList[randomIndex]}`;
    
    const desktop = document.getElementById('desktop');
    const x = Math.random() * (desktop.clientWidth - 260);
    const y = Math.random() * (desktop.clientHeight - 100);
    
    toast.style.left = `${x}px`;
    toast.style.top = `${y}px`;
    desktop.appendChild(toast);
    
    setTimeout(() => { toast.remove(); }, 3000);
}


// Hacking / Panic Sequence Protocol
function triggerPanic() {
    const overlay = document.getElementById('panic-overlay');
    const term = document.getElementById('terminal-text');
    overlay.style.display = 'flex';
    document.body.classList.add('screen-shake');
    term.innerHTML = '';
    
    const lines = [
        "Initializing system lock...",
        "Tracing network interface ... OK",
        "Target identified: ABEEHA",
        "Searching emotional databases...",
        "Accessing core file: MUNEEB_BRAIN_CELLS",
        "Critical warning: Storage capacity exceeded.",
        "Error: Love overflow detected. Overload 9999%",
        "Redirecting system power to heart melt protocol...",
        "Executing emergency hack sequence...",
        "3...",
        "2...",
        "1..."
    ];
    
    let lineIdx = 0;
    
    function writeLine() {
        if (lineIdx < lines.length) {
            term.innerHTML += `> ${lines[lineIdx]}<br>`;
            term.scrollTop = term.scrollHeight;
            lineIdx++;
            setTimeout(writeLine, 400);
        } else {
            setTimeout(() => {
                document.body.classList.remove('screen-shake');
                overlay.style.display = 'none';
                showGrandCard();
            }, 600);
        }
    }
    
    writeLine();
}

function showGrandCard() {
    const card = document.createElement('div');
    card.className = 'love-card-fullscreen';
    
    card.innerHTML = `
        <div class="love-card-heart"><i class="fa-solid fa-heart-crack"></i></div>
        <h2 style="font-size: 24px; color: #ffd700; margin-bottom: 15px;">system hacked!</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #f3f3f6; margin-bottom: 25px;">
            just kidding! 💖 i love you so much Abeeha. 
            we did it - 2 full years together! here's to forever.
        </p>
        <button class="alert-ok-btn" onclick="this.parentElement.remove()">Return to Desktop</button>
    `;
    
    document.body.appendChild(card);
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height, true));
        }, i * 50);
    }
}

// Redeem coupon script
function redeemCoupon(cardId, couponName) {
    const card = document.getElementById(cardId);
    if (!card) return;
    
    // Add redeemed state styling
    card.classList.add('redeemed');
    
    // Disable button
    const btn = card.querySelector('.coupon-redeem-btn');
    if (btn) {
        btn.disabled = true;
        btn.innerText = "Claimed";
    }
    
    // Spawn success toast notification
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.borderColor = '#ff368a';
    toast.innerHTML = `<i class="fa-solid fa-ticket" style="color: #ff368a;"></i> Claimed! Screenshot this to Muneeb! 🎫`;
    
    const desktop = document.getElementById('desktop');
    const x = Math.random() * (desktop.clientWidth - 280);
    const y = Math.random() * (desktop.clientHeight - 100);
    toast.style.left = `${x}px`;
    toast.style.top = `${y}px`;
    desktop.appendChild(toast);
    
    setTimeout(() => { toast.remove(); }, 4000);
    
    // Spawn some gold particles for confirmation effect
    for (let i = 0; i < 10; i++) {
        particles.push(new Particle(desktop.clientWidth / 2, desktop.clientHeight / 2, true));
    }
}

const heartBtn = document.getElementById('heart-btn');
if (heartBtn) {
    heartBtn.addEventListener('click', () => {
        triggerCompliments();
    });
}
