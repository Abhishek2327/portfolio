/* ==========================================================
   Abhishek Portfolio — Interactive Sky-to-Nightfall Logic
   ========================================================== */

const PROJECTS = {
    bloodlink: {
        eyebrow: 'FULL STACK · JUNE 2026 – JULY 2026',
        title: 'BloodLink',
        accent: '#f2c94c',
        summary: 'A full-stack blood donation management platform supporting donors, blood requests, and hospitals with automated email notifications and certificate generation.',
        highlights: [
            'Engineered 5+ core workflows for donors, blood requests, and hospitals using React, Node.js, Express, and MongoDB.',
            'Built 5+ responsive pages with reusable components and structured routing for seamless navigation.',
            'Automated 2+ manual workflows using Gmail SMTP and PDFKit for email notifications and certificate generation, cutting administrative effort by ~40%.'
        ],
        tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'PDFKit', 'SSE'],
        live: 'https://bloodlink-drab.vercel.app/',
        github: 'https://github.com/Abhishek2327/-BloodLink',
        previewClass: 'mockup-blood',
        badge: 'BLOOD DONATION PLATFORM',
        badgeClass: '',
        domain: 'bloodlink-drab.vercel.app',
        pills: ['JWT & SSE', 'PDFKit', 'Gmail SMTP'],
        metrics: [
            { value: '5+', label: 'Core workflows' },
            { value: '~40%', label: 'Less admin effort' }
        ]
    },
    leavepass: {
        eyebrow: 'FULL STACK · 2026',
        title: 'IIITU LeavePass',
        accent: '#8fb0df',
        summary: 'A full-stack campus leave management system with dedicated portals for students, parents, wardens, administrators, and security staff featuring encrypted OTP verification and QR passes.',
        highlights: [
            'Engineered multi-stage approval workflows across 5 dedicated role portals via REST APIs.',
            'Implemented secure six-digit OTP authentication using PBKDF2-based salted hashing and AES-256-GCM encryption with attempt limits, expiry, and resend cooldowns.',
            'Developed QR-based digital leave passes with token validation and exit/return tracking — backed by 81 passing regression tests including concurrent OTP verification.'
        ],
        tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AES-256-GCM', 'PBKDF2'],
        live: 'https://iiitu-leave-pass.vercel.app/login',
        github: 'https://github.com/Abhishek2327',
        previewClass: 'mockup-place',
        badge: 'CAMPUS LEAVE SYSTEM',
        badgeClass: 'badge-blue',
        domain: 'iiitu-leave-pass.vercel.app',
        pills: ['AES-256-GCM', 'PBKDF2 OTP', 'QR Passes'],
        metrics: [
            { value: '5', label: 'Role portals' },
            { value: '81', label: 'Passing tests' }
        ]
    },
    researchmind: {
        eyebrow: 'MULTI-AGENT AI · AUGUST 2026',
        title: 'ResearchMind',
        accent: '#d1d5db',
        summary: 'A four-agent AI research pipeline that automates end-to-end topic-to-report generation through coordinated Search, Reader, Writer, and Critic agents.',
        highlights: [
            'Architected a four-agent pipeline using Python, LangChain, and Groq API automating topic-to-report generation.',
            'Integrated Tavily API and BeautifulSoup4 for web search, source extraction, and LLM-powered processing.',
            'Built a Streamlit interface with real-time agent tracking and Markdown export in a single workflow.'
        ],
        tech: ['Python', 'LangChain', 'Groq API', 'Tavily API', 'BeautifulSoup4', 'Streamlit'],
        github: 'https://github.com/Abhishek2327',
        previewClass: 'mockup-research',
        badge: 'MULTI-AGENT AI PIPELINE',
        badgeClass: 'badge-grey',
        domain: 'researchmind.ai',
        pills: ['LangChain', 'Groq API', 'Tavily API', 'Streamlit'],
        metrics: [
            { value: '4 Agents', label: 'Search · Reader · Writer · Critic' },
            { value: 'Markdown', label: 'Live tracking & export' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndSpy();
    initMobileDrawer();
    initWordReveal();
    initParallaxAndTimelines();
    initProjectModal();
    initContactToggle();
    initDinoGame();
});

/* ==================== HEADER & SCROLL SPY ==================== */
function initHeaderAndSpy() {
    const header = document.getElementById('site-header');
    const footer = document.getElementById('contact');
    const navLinks = Array.from(document.querySelectorAll('#nav-links a'));
    const sections = navLinks
        .map(link => document.getElementById(link.dataset.section))
        .filter(Boolean);

    function update() {
        const y = window.scrollY;
        if (header) {
            header.classList.toggle('scrolled', y > 260);
            if (footer) {
                const rect = footer.getBoundingClientRect();
                header.classList.toggle('on-night', rect.top < 72);
            }
        }

        let activeId = '';
        for (const section of sections) {
            const top = section.getBoundingClientRect().top;
            if (top <= window.innerHeight * 0.42) {
                activeId = section.id;
            }
        }
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === activeId);
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ==================== MOBILE DRAWER ==================== */
function initMobileDrawer() {
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    function close() {
        btn.classList.remove('open');
        drawer.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
    }

    btn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
        drawer.setAttribute('aria-hidden', String(!isOpen));
    });

    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ==================== SCROLL-LINKED WORD REVEAL ==================== */
function initWordReveal() {
    const el = document.getElementById('reveal-statement');
    if (!el) return;

    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
    const wordEls = Array.from(el.querySelectorAll('.word'));

    function update() {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.88;
        const end = vh * 0.3;
        const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        const litCount = Math.round(progress * wordEls.length);

        wordEls.forEach((span, idx) => {
            span.classList.toggle('lit', idx < litCount);
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ==================== PARALLAX CLOUDS & AIRPLANE TIMELINES ==================== */
function initParallaxAndTimelines() {
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    const timelines = Array.from(document.querySelectorAll('[data-timeline]')).map(el => {
        const path = el.querySelector('.flight-path-progress');
        const plane = el.querySelector('.flight-plane');
        const milestones = Array.from(el.querySelectorAll('.milestone'));
        const length = path ? path.getTotalLength() : 0;
        if (path && length) {
            path.style.strokeDasharray = `${length}`;
            path.style.strokeDashoffset = `${length}`;
        }
        return { el, path, plane, milestones, length };
    });

    let ticking = false;

    function render() {
        const vh = window.innerHeight;

        parallaxEls.forEach(el => {
            const speed = parseFloat(el.dataset.parallax || '0');
            const rect = el.getBoundingClientRect();
            const offset = (rect.top - vh * 0.5) * speed;
            el.style.translate = `0 ${offset.toFixed(1)}px`;
        });

        timelines.forEach(t => {
            const rect = t.el.getBoundingClientRect();
            const start = vh * 0.78;
            const end = vh * 0.25;
            const raw = (start - rect.top) / Math.max(1, rect.height - (end - start) * 0.4);
            const progress = Math.max(0, Math.min(1, raw));

            if (t.path && t.length) {
                t.path.style.strokeDashoffset = `${t.length * (1 - progress)}`;

                if (t.plane) {
                    const pt = t.path.getPointAtLength(t.length * progress);
                    const nextPt = t.path.getPointAtLength(Math.min(t.length, t.length * progress + 1.5));
                    const angle = Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * (180 / Math.PI) + 90;
                    t.plane.style.left = `${pt.x}%`;
                    t.plane.style.top = `${pt.y}%`;
                    t.plane.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
                }
            }

            const count = t.milestones.length;
            t.milestones.forEach((m, i) => {
                const threshold = count === 1 ? 0.1 : (i / count) * 0.85 + 0.04;
                m.classList.toggle('reached', progress >= threshold);
            });
        });

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(render);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    render();
}

/* ==================== PROJECT DETAIL MODAL ==================== */
function initProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const topBar = document.getElementById('modal-top-bar');
    const closeBtn = document.getElementById('modal-close');
    const visual = document.getElementById('modal-visual');
    const eyebrow = document.getElementById('modal-eyebrow');
    const title = document.getElementById('modal-title');
    const summary = document.getElementById('modal-summary');
    const highlights = document.getElementById('modal-highlights');
    const tech = document.getElementById('modal-tech');
    const links = document.getElementById('modal-links');
    let lastTrigger = null;

    function openModal(key, trigger) {
        const data = PROJECTS[key];
        if (!data) return;

        lastTrigger = trigger;
        topBar.style.background = data.accent;
        eyebrow.textContent = data.eyebrow;
        title.textContent = data.title;
        summary.textContent = data.summary;

        highlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
        tech.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');
        links.innerHTML = `
            ${data.live ? `<a href="${data.live}" target="_blank" rel="noopener noreferrer" class="modal-btn">Live Demo &#8599;</a>` : ''}
            <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="modal-btn">
                GitHub &#8599;
            </a>
        `;

        visual.innerHTML = `
            <div class="mockup-window" style="width:100%;">
                <div class="mockup-bar">
                    <span></span><span></span><span></span>
                    <small>${data.domain}</small>
                </div>
                <div class="mockup-body ${data.previewClass}">
                    <div class="mockup-badge ${data.badgeClass}">${data.badge}</div>
                    <div class="mockup-title">${data.title}</div>
                    <div class="mockup-pills">${data.pills.map(p => `<span>${p}</span>`).join('')}</div>
                    <div class="mockup-metrics">
                        ${data.metrics.map(m => `<div><strong>${m.value}</strong><small>${m.label}</small></div>`).join('')}
                    </div>
                </div>
            </div>
        `;

        modal.hidden = false;
        document.body.classList.add('modal-open');
        closeBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-project]').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
}

/* ==================== CONTACT FORM TOGGLE ==================== */
function initContactToggle() {
    const toggle = document.getElementById('toggle-contact-form');
    const wrap = document.getElementById('footer-form-wrap');
    if (!toggle || !wrap) return;

    toggle.addEventListener('click', () => {
        const isHidden = wrap.hidden;
        wrap.hidden = !isHidden;
        toggle.setAttribute('aria-expanded', String(isHidden));
        toggle.textContent = isHidden ? 'Hide message form' : 'Send a message';
        if (isHidden) {
            const firstInput = wrap.querySelector('input');
            if (firstInput) firstInput.focus();
        }
    });
}

/* ==================== PLAYABLE DINO MINI-GAME ==================== */
function initDinoGame() {
    const canvas = document.getElementById('dino-canvas');
    const playBtn = document.getElementById('play-dino-btn');
    const statusEl = document.getElementById('dino-status');
    const scoreEl = document.getElementById('score-current');
    const bestEl = document.getElementById('score-best');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const BEST_KEY = 'abhishek_dino_best';
    let best = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0;
    if (bestEl) bestEl.textContent = String(best);

    const GROUND = 98;
    const dino = { x: 82, y: GROUND, vy: 0, w: 28, h: 30, grounded: true };
    let obstacles = [];
    let score = 0;
    let speed = 5.4;
    let frame = 0;
    let spawnTimer = 70;
    let running = false;
    let gameOver = false;
    let rafId = null;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = canvas.clientWidth || 1200;
        canvas.width = width * dpr;
        canvas.height = 110 * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
    }

    function resetGame(autoStart = false) {
        dino.y = GROUND;
        dino.vy = 0;
        dino.grounded = true;
        obstacles = [];
        score = 0;
        speed = 5.4;
        frame = 0;
        spawnTimer = 65;
        gameOver = false;
        running = autoStart;
        if (scoreEl) scoreEl.textContent = '0';
        if (statusEl) {
            statusEl.innerHTML = running
                ? 'Running! Press <kbd>Space</kbd> / <kbd>&uarr;</kbd> to jump.'
                : 'Tap or press <kbd>Space</kbd> / <kbd>&uarr;</kbd> to jump over <code>&lt;/&gt;</code> obstacles. Press <kbd>Esc</kbd> to reset.';
        }
        draw();
        if (running && !rafId) loop();
    }

    function jump() {
        if (gameOver) {
            resetGame(true);
            return;
        }
        if (!running) {
            running = true;
            if (statusEl) statusEl.innerHTML = 'Running! Press <kbd>Space</kbd> / <kbd>&uarr;</kbd> to jump.';
            if (!rafId) loop();
        }
        if (dino.grounded) {
            dino.vy = -10.8;
            dino.grounded = false;
        }
    }

    function drawDino(x, bottomY) {
        const legSwap = running && dino.grounded && Math.floor(frame / 6) % 2 === 0;
        ctx.fillStyle = '#f8fafc';
        // Head
        ctx.fillRect(x + 12, bottomY - 30, 14, 10);
        ctx.fillStyle = '#0e1522';
        ctx.fillRect(x + 16, bottomY - 28, 3, 3);
        ctx.fillStyle = '#f8fafc';
        // Body
        ctx.fillRect(x + 5, bottomY - 20, 14, 13);
        // Tail
        ctx.fillRect(x, bottomY - 19, 5, 5);
        ctx.fillRect(x - 3, bottomY - 22, 3, 4);
        // Tiny arm
        ctx.fillRect(x + 19, bottomY - 17, 4, 3);
        // Legs
        if (legSwap) {
            ctx.fillRect(x + 7, bottomY - 7, 4, 7);
            ctx.fillRect(x + 14, bottomY - 7, 4, 4);
        } else {
            ctx.fillRect(x + 7, bottomY - 7, 4, 4);
            ctx.fillRect(x + 14, bottomY - 7, 4, 7);
        }
    }

    function draw() {
        const w = canvas.clientWidth || 1200;
        ctx.clearRect(0, 0, w, 110);

        // Ground line
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, GROUND + 0.5);
        ctx.lineTo(w, GROUND + 0.5);
        ctx.stroke();

        // Draw obstacles (</> code symbols)
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.textBaseline = 'bottom';
        obstacles.forEach(ob => {
            ctx.fillStyle = ob.color;
            ctx.fillText(ob.label, ob.x, GROUND);
        });

        drawDino(dino.x, dino.y);

        if (gameOver) {
            ctx.fillStyle = '#f2c94c';
            ctx.font = '600 13px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER — TAP OR PRESS SPACE TO RETRY', w / 2, 42);
            ctx.textAlign = 'start';
        }
    }

    function loop() {
        if (!running) {
            rafId = null;
            return;
        }
        frame++;
        const w = canvas.clientWidth || 1200;

        // Physics
        dino.vy += 0.58;
        dino.y += dino.vy;
        if (dino.y >= GROUND) {
            dino.y = GROUND;
            dino.vy = 0;
            dino.grounded = true;
        }

        // Spawn obstacles
        spawnTimer--;
        if (spawnTimer <= 0) {
            const labels = ['</>', '{ }', '01'];
            const label = labels[Math.floor(Math.random() * labels.length)];
            obstacles.push({
                x: w + 30,
                w: 32,
                h: 18,
                label,
                color: label === '</>' ? '#f2c94c' : '#b8cbe8'
            });
            spawnTimer = Math.max(46, Math.floor(82 - speed * 2 + Math.random() * 44));
        }

        // Move & collide
        for (let i = obstacles.length - 1; i >= 0; i--) {
            const ob = obstacles[i];
            ob.x -= speed;

            const hitX = dino.x + 20 > ob.x + 4 && dino.x + 4 < ob.x + ob.w - 4;
            const hitY = dino.y > GROUND - ob.h;
            if (hitX && hitY) {
                running = false;
                gameOver = true;
                if (score > best) {
                    best = score;
                    localStorage.setItem(BEST_KEY, String(best));
                    if (bestEl) bestEl.textContent = String(best);
                }
                if (statusEl) statusEl.textContent = `Game over — Score ${score}. Best ${best}. Press Space or tap to retry.`;
                draw();
                rafId = null;
                return;
            }

            if (ob.x < -60) {
                obstacles.splice(i, 1);
                score++;
                if (scoreEl) scoreEl.textContent = String(score);
                speed = Math.min(10.5, 5.4 + score * 0.14);
            }
        }

        draw();
        rafId = requestAnimationFrame(loop);
    }

    canvas.addEventListener('click', jump);
    if (playBtn) playBtn.addEventListener('click', () => {
        canvas.scrollIntoView({ behavior: 'smooth', block: 'center' });
        resetGame(true);
    });

    document.addEventListener('keydown', e => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;

        const footerVisible = canvas.getBoundingClientRect().top < window.innerHeight;
        if ((e.code === 'Space' || e.code === 'ArrowUp') && footerVisible) {
            e.preventDefault();
            jump();
        } else if (e.code === 'Escape' && (running || gameOver)) {
            resetGame(false);
        }
    });

    window.addEventListener('resize', resize);
    resize();
}
