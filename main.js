const canvas = document.getElementById('bloodCanvas');
const wrapper = document.querySelector('.main-wrapper');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    canvas.style.transform = `translate(${x * 1.5}px, ${y * 1.5}px)`;
    wrapper.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
});

const playBtn = document.getElementById('playBtn');
const waveBars = document.querySelectorAll('.wave-bar');

const audio = new Audio('zepp-five.mp3');
audio.volume = 0.5;
audio.currentTime = 39;

let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        playBtn.classList.remove('playing');
        waveBars.forEach(bar => bar.style.animationPlayState = 'paused');
    } else {
        audio.play();
        isPlaying = true;
        playBtn.classList.add('playing');
        waveBars.forEach(bar => bar.style.animationPlayState = 'running');
    }
});

audio.addEventListener('ended', () => {
    isPlaying = false;
    playBtn.classList.remove('playing');
    waveBars.forEach(bar => bar.style.animationPlayState = 'paused');
});

const ctx = canvas.getContext('2d');
let drops = [];
const dropCount = 80;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);

resize();

class BloodDrop {
    constructor(spawnAnywhere = false) {
        this.reset(spawnAnywhere);
    }

    reset(spawnAnywhere) {
        this.x = Math.random() * canvas.width;
        this.y = spawnAnywhere ? (Math.random() * canvas.height) : (-50 - Math.random() * 500);
        
        this.mass = Math.random() * 3 + 1.5;
        this.velocity = 0;
        this.acceleration = 0;
        this.gravity = 0.15;
        this.airResistance = 0.002;
        this.viscosity = 0.98;
        
        this.isHanging = Math.random() > 0.65;
        this.hangDuration = Math.random() * 180 + 60;
        this.hangTimer = 0;
        this.wobblePhase = Math.random() * Math.PI * 2;
        
        this.baseSize = this.mass * 1.2;
        this.currentSize = this.baseSize;
        
        this.isArterial = Math.random() > 0.5;
        this.hue = this.isArterial ? 0 : 355;
        this.saturation = this.isArterial ? 85 : 75;
        this.lightness = this.isArterial ? 35 : 25;
        this.opacity = Math.random() * 0.3 + 0.6;
        
        this.trail = [];
        this.maxTrailLength = Math.floor(this.mass * 15);
        
        this.age = 0;
        this.coagulationRate = Math.random() * 0.0005 + 0.0002;
    }

    update() {
        this.age++;
        
        if (this.isHanging) {
            this.hangTimer++;
            
            this.wobblePhase += 0.05;

            const wobble = Math.sin(this.wobblePhase) * 0.3;

            this.x += wobble;
            
            const growth = Math.min(this.hangTimer / this.hangDuration, 1);

            this.currentSize = this.baseSize * (1 + growth * 0.8);
            
            this.stretchY = 1 + growth * 0.6;
            this.stretchX = 1 - growth * 0.2;
            
            if (this.hangTimer >= this.hangDuration) {
                this.isHanging = false;
                this.velocity = 0.2;
            }
        } else {
            this.acceleration = this.gravity - (this.velocity * this.velocity * this.airResistance);
            this.velocity += this.acceleration;
            this.velocity *= this.viscosity;
            
            const speed = Math.abs(this.velocity);

            this.stretchY = 1 + speed * 0.15;
            this.stretchX = 1 - speed * 0.08;
            
            this.y += this.velocity;
            this.x += (Math.random() - 0.5) * 0.3;
        }

        if (!this.isHanging && this.velocity > 0.5) {
            this.trail.unshift({
                x: this.x,
                y: this.y,
                size: this.currentSize * (0.4 + Math.random() * 0.2),
                age: 0
            });
        }
        
        this.trail.forEach(point => point.age++);

        while (this.trail.length > this.maxTrailLength) this.trail.pop();

        if (this.age > 200) {
            this.lightness = Math.max(15, this.lightness - this.coagulationRate);
            this.opacity = Math.max(0.3, this.opacity - this.coagulationRate * 0.5);
        }

        if (this.y > canvas.height + 300) this.reset(false);
    }

    draw() {
        const color = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.opacity})`;
        const darkColor = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness * 0.6}%, ${this.opacity * 0.8})`;
        
        if (this.trail.length > 1) {
            for (let i = 0; i < this.trail.length - 1; i++) {
                const point = this.trail[i];
                const nextPoint = this.trail[i + 1];
                const fadeAge = point.age / this.maxTrailLength;
                const alpha = this.opacity * (1 - fadeAge) * 0.7;
                const trailLight = this.lightness * (1 - fadeAge * 0.3);
                
                ctx.beginPath();
                ctx.moveTo(point.x, point.y);
                ctx.lineTo(nextPoint.x, nextPoint.y);
                ctx.strokeStyle = `hsla(${this.hue}, ${this.saturation}%, ${trailLight}%, ${alpha})`;
                ctx.lineWidth = point.size * 1.5;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
        }

        const stretchX = this.stretchX || 1;
        const stretchY = this.stretchY || 1;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(stretchX, stretchY);
        
        const mainGradient = ctx.createRadialGradient(
            -this.currentSize * 0.3, -this.currentSize * 0.3, this.currentSize * 0.1,
            0, 0, this.currentSize
        );
        mainGradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness * 1.4}%, ${this.opacity})`);
        mainGradient.addColorStop(0.4, color);
        mainGradient.addColorStop(1, darkColor);
        
        ctx.beginPath();
        ctx.arc(0, 0, this.currentSize, 0, Math.PI * 2);
        ctx.fillStyle = mainGradient;
        ctx.fill();
        
        if (this.age < 400) {
            const highlightOpacity = (1 - this.age / 400) * 0.25;
            ctx.beginPath();
            ctx.arc(-this.currentSize * 0.35, -this.currentSize * 0.35, this.currentSize * 0.25, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 220, 200, ${highlightOpacity})`;
            ctx.fill();
            
            ctx.beginPath();
            ctx.ellipse(this.currentSize * 0.25, this.currentSize * 0.15, this.currentSize * 0.12, this.currentSize * 0.25, Math.PI / 6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 200, 180, ${highlightOpacity * 0.5})`;
            ctx.fill();
        }
        
        ctx.restore();
    }
}

function init() {
    drops = [];

    for (let i = 0; i < dropCount; i++) drops.push(new BloodDrop(true));
}

function animate() {
    ctx.fillStyle = 'rgba(1, 1, 1, 0.02)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drops.forEach(drop => {
        drop.update();
        drop.draw();
    });

    requestAnimationFrame(animate);
}

init();
animate();

let lastX = 0, lastY = 0;

window.addEventListener('mousemove', (e) => {
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);

    if (dist > 30 && Math.random() > 0.8) {
        const splash = new BloodDrop(false);
        splash.x = e.clientX + (Math.random() - 0.5) * 20;
        splash.y = e.clientY + (Math.random() - 0.5) * 20;
        splash.velocity = Math.random() * 2 + 1;
        splash.isHanging = false;
        drops.push(splash);
        
        if (drops.length > 150) drops.shift();
    }
    
    lastX = e.clientX;
    lastY = e.clientY;
});
