const canvas = document.getElementById('bloodCanvas');
const wrapper = document.querySelector('.section-hero');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    canvas.style.transform = `translate(${x * 1.2}px, ${y * 1.2}px)`;

    if (wrapper) wrapper.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
});

const playBtn = document.getElementById('playBtn');
const waveBars = document.querySelectorAll('.wave-bar');

const audio = new Audio('assets/zepp-five.mp3');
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
const dropCount = 35;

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
        this.y = spawnAnywhere ? (Math.random() * canvas.height) : (-50 - Math.random() * 300);
        this.mass = Math.random() * 3 + 1.5;
        this.velocity = 0;
        this.gravity = 0.12;
        this.viscosity = 0.97;
        this.isHanging = Math.random() > 0.6;
        this.hangDuration = Math.random() * 120 + 40;
        this.hangTimer = 0;
        this.wobblePhase = Math.random() * Math.PI * 2;
        this.baseSize = this.mass * 1.2;
        this.currentSize = this.baseSize;
        this.hue = Math.random() > 0.5 ? 0 : 355;
        this.saturation = 80;
        this.lightness = Math.random() > 0.5 ? 32 : 22;
        this.opacity = Math.random() * 0.3 + 0.5;
        this.trail = [];
        this.maxTrailLength = Math.floor(this.mass * 8);
        this.age = 0;
        this.coagulationRate = 0.0003;
    }

    update() {
        this.age++;

        if (this.isHanging) {
            this.hangTimer++;
            this.wobblePhase += 0.04;
            this.x += Math.sin(this.wobblePhase) * 0.2;

            const growth = Math.min(this.hangTimer / this.hangDuration, 1);

            this.currentSize = this.baseSize * (1 + growth * 0.7);
            this.stretchY = 1 + growth * 0.5;
            this.stretchX = 1 - growth * 0.15;

            if (this.hangTimer >= this.hangDuration) {
                this.isHanging = false;
                this.velocity = 0.2;
            }
        } else {
            this.velocity = (this.velocity + this.gravity) * this.viscosity;

            const speed = Math.abs(this.velocity);

            this.stretchY = 1 + speed * 0.12;
            this.stretchX = 1 - speed * 0.06;
            this.y += this.velocity;
            this.x += (Math.random() - 0.5) * 0.2;
        }

        if (!this.isHanging && this.velocity > 0.8)
            this.trail.unshift({ x: this.x, y: this.y, size: this.currentSize * 0.4, age: 0 });

        this.trail.forEach(p => p.age++);

        while (this.trail.length > this.maxTrailLength) this.trail.pop();

        if (this.age > 300) {
            this.lightness = Math.max(12, this.lightness - this.coagulationRate);
            this.opacity = Math.max(0.25, this.opacity - this.coagulationRate * 0.4);
        }

        if (this.y > canvas.height + 200) this.reset(false);
    }

    draw() {
        const color = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.opacity})`;
        const darkColor = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness * 0.55}%, ${this.opacity * 0.75})`;

        if (this.trail.length > 1) {
            for (let i = 0; i < this.trail.length - 1; i++) {
                const p = this.trail[i];
                const n = this.trail[i + 1];
                const a = this.opacity * (1 - p.age / this.maxTrailLength) * 0.6;

                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(n.x, n.y);
                ctx.strokeStyle = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${a})`;
                ctx.lineWidth = p.size * 1.4;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
        }

        const sx = this.stretchX || 1;
        const sy = this.stretchY || 1;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(sx, sy);

        const g = ctx.createRadialGradient(
            -this.currentSize * 0.3, -this.currentSize * 0.3, this.currentSize * 0.1,
            0, 0, this.currentSize
        );
        g.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness * 1.4}%, ${this.opacity})`);
        g.addColorStop(0.4, color);
        g.addColorStop(1, darkColor);

        ctx.beginPath();
        ctx.arc(0, 0, this.currentSize, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        if (this.age < 300) {
            const ho = (1 - this.age / 300) * 0.2;

            ctx.beginPath();
            ctx.arc(-this.currentSize * 0.35, -this.currentSize * 0.35, this.currentSize * 0.22, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 210, 190, ${ho})`;
            ctx.fill();
        }

        ctx.restore();
    }
}

function init() {
    drops = [];

    for (let i = 0; i < dropCount; i++) drops.push(new BloodDrop(true));
}

let frameCount = 0;

function animate() {
    frameCount++;

    if (frameCount % 2 === 0) {
        ctx.fillStyle = 'rgba(1, 1, 1, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drops.forEach(drop => {
            drop.update();
            drop.draw();
        });
    }

    requestAnimationFrame(animate);
}

init();
animate();

let lastX = 0, lastY = 0;

window.addEventListener('mousemove', (e) => {
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);

    if (dist > 50 && Math.random() > 0.85) {
        const splash = new BloodDrop(false);
        splash.x = e.clientX + (Math.random() - 0.5) * 15;
        splash.y = e.clientY + (Math.random() - 0.5) * 15;
        splash.velocity = Math.random() * 1.5 + 0.5;
        splash.isHanging = false;

        drops.push(splash);

        if (drops.length > 60) drops.shift();
    }

    lastX = e.clientX;
    lastY = e.clientY;
});

const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealEls.forEach(el => io.observe(el));
}

else revealEls.forEach(el => el.classList.add('in'));

const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) current = section.id;
    });

    navLinks.forEach(link =>  link.classList.toggle('active', link.dataset.section === current));
});

function detectLang() {
    const langs = navigator.languages || [navigator.language || 'en'];

    for (const l of langs) {
        const code = l.toLowerCase().slice(0, 2);

        if (code === 'ru') return 'ru';

        if (code === 'tr') return 'tr';
    }

    return 'en';
}

const lang = detectLang();
const t = i18n[lang];

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const keys = el.dataset.i18n.split('.');
        let val = t;

        keys.forEach(k => val = val && val[k]);

        if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-section]').forEach(link => {
        const key = link.dataset.section;

        if (t.nav[key]) link.textContent = t.nav[key];
    });

    const quoteEl = document.querySelector('.quote');

    if (quoteEl) {
        quoteEl.innerHTML = '';

        const lines = Array.isArray(t.hero.quote) ? t.hero.quote : [t.hero.quote];
        let delay = 1;

        lines.forEach((line, i) => {
            const span = document.createElement('span');
            span.className = 'quote-line';

            const chars = line.length;
            const duration = Math.max(chars * 0.045, 0.6);

            span.style.setProperty('--chars', chars);
            span.style.setProperty('--duration', duration + 's');
            span.style.setProperty('--delay', delay + 's');

            if (i === lines.length - 1) span.style.setProperty('--blink-delay', (delay + duration) + 's');

            span.textContent = line;
            quoteEl.appendChild(span);

            delay += duration;
        });
    }

    document.querySelector('#about .section-title').textContent = t.about.title;
    document.querySelector('#stack .section-title').textContent = t.stack.title;
    document.querySelector('#projects .section-title').textContent = t.projects.title;
    document.querySelector('#contact .section-title').textContent = t.contact.title;

    const aboutBlocks = document.querySelectorAll('.about-block');
    const aboutKeys = ['role', 'education', 'psychology', 'languages'];

    aboutBlocks.forEach((block, i) => {
        const key = aboutKeys[i];

        block.querySelector('.about-label').textContent = t.about[`${key}_label`];
        block.querySelector('.about-text').textContent = t.about[`${key}_value`];
    });

    const mindsetList = document.querySelector('.mindset-list');
    mindsetList.innerHTML = '';

    t.about.mindset.forEach(item => {
        const el = document.createElement('div');
        el.className = 'mindset-item';
        el.innerHTML = `
            <span class="mindset-icon">${emojify(item.icon)}</span>
            <div>
                <b>${item.label}</b>
                <p>${item.text}</p>
            </div>
        `;

        mindsetList.appendChild(el);
    });

    document.querySelector('.plans-list .about-label').textContent = t.about.plans_title;

    const planItems = document.querySelectorAll('.plan-item');

    t.about.plans.forEach((plan, i) => {
        if (planItems[i]) planItems[i].innerHTML = emojify(plan);
    });

    const stackGroups = document.querySelectorAll('.stack-label');
    t.stack.groups.forEach((label, i) => {
        if (stackGroups[i]) stackGroups[i].textContent = label;
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        const cat = btn.dataset.cat;

        if (t.projects.tabs[cat]) btn.textContent = t.projects.tabs[cat];
    });

    document.querySelector('.license-note').innerHTML = t.contact.license;
}

const grid = document.getElementById('projects-grid');
const tabs = document.querySelectorAll('.tab-btn');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');

function renderProjects(cat) {
    const list = cat === 'all' ? projects : projects.filter(p => p.category === cat);

    grid.innerHTML = '';

    list.forEach((proj, i) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = (i * 0.03) + 's';

        const desc = proj.description[lang] || proj.description.en || proj.description;

        card.innerHTML = `
            <div class="project-card-top">
                <span class="project-emoji">${emojify(proj.emoji)}</span>
                <div class="project-cat-dot"></div>
            </div>
            <div class="project-name">${proj.name}</div>
            <p class="project-desc">${desc}</p>
            <div class="project-arrow">→</div>
        `;

        card.addEventListener('click', () => openModal(proj));

        grid.appendChild(card);
    });
}

function openModal(proj) {
    document.getElementById('modal-emoji').innerHTML = emojify(proj.emoji);
    document.getElementById('modal-name').textContent = proj.name;
    document.getElementById('modal-desc').textContent = proj.description[lang] || proj.description.en || proj.description;

    const links = document.getElementById('modal-links');
    links.innerHTML = '';

    const ghLink = document.createElement('a');
    ghLink.href = proj.github;
    ghLink.target = '_blank';
    ghLink.className = 'modal-link';
    ghLink.innerHTML = `<span>${t.projects.github_btn}</span>`;
    links.appendChild(ghLink);

    if (proj.link) {
        const siteLink = document.createElement('a');
        siteLink.href = proj.link;
        siteLink.target = '_blank';
        siteLink.className = 'modal-link';
        siteLink.innerHTML = `<span>${t.projects.site_btn}</span>`;
        links.appendChild(siteLink);
    }

    modal.classList.add('open');
}

modalClose.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

tabs.forEach(btn => {
    btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.cat);
    });
});

applyTranslations();
renderProjects('all');
