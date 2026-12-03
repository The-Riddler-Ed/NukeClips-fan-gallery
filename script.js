/* ================= 橘子雨 ================= */
function startOrangeRain() {
    const box = document.getElementById('orange-rain');
    if (!box) return;

    // 电脑端窗口越宽，橘子稍微多一点
    const COUNT = 28;

    function makeDrop() {
        const drop = document.createElement('div');
        drop.className = 'orange-drop';
        drop.textContent = '🍊';

        const size     = 16 + Math.random() * 22;   // 大小
        const duration = 7 + Math.random() * 7;     // 下落时间
        const delay    = Math.random() * 6;         // 延迟

        drop.style.left = Math.random() * 100 + '%';
        drop.style.fontSize = size + 'px';
        drop.style.animationDuration = duration + 's';
        drop.style.animationDelay = delay + 's';

        box.appendChild(drop);

        // 动画结束就删掉，避免页面越跑越卡
        setTimeout(() => drop.remove(), (duration + delay) * 1000 + 500);
    }

    for (let i = 0; i < COUNT; i++) {
        setTimeout(makeDrop, i * 260);
    }
    setInterval(makeDrop, 620);
}

/* ================= 进站弹窗 ================= */
function setupModal() {
    const modal = document.getElementById('disclaimer');
    const btn = document.getElementById('enter-btn');
    if (!modal || !btn) return;

    document.body.classList.add('modal-open');

    btn.addEventListener('click', () => {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
        setTimeout(() => { modal.style.display = 'none'; }, 500);
    });
}

/* ================= 图片缺失时给个占位 ================= */
function setupImageFallback() {
    // 首屏 GIF 没放进去时，显示提示方块
    const media = document.querySelector('.hero-media');
    const gif = document.querySelector('.hero-gif');
    if (media && gif) {
        gif.addEventListener('error', () => media.classList.add('is-missing'));
        if (gif.complete && gif.naturalWidth === 0) media.classList.add('is-missing');
    }

    // 头像没放进去时，用名字首字母代替
    document.querySelectorAll('.avatar').forEach(img => {
        const swap = () => {
            const holder = img.closest('.artist-card') || img.closest('.artist-head');
            const nameEl = holder
                ? (holder.querySelector('.artist-name') || holder.querySelector('.artist-head-text h1'))
                : null;
            const raw = nameEl ? (nameEl.dataset.name || nameEl.textContent).trim() : '';
            const token = raw.includes(' ') ? raw.split(/\s+/).pop() : raw;
            const letter = token ? token.charAt(0).toUpperCase() : '?';
            img.outerHTML = '<span class="avatar-letter">' + letter + '</span>';
        };
        img.addEventListener('error', swap);
        // 图片在脚本执行前就已经 404 的情况
        if (img.complete && img.naturalWidth === 0) swap();
    });
}

/* ================= 背景配乐 ================= */
function setupMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (!audio || !btn) return;

    let started = false;

    function setIcon() {
        btn.textContent = audio.paused ? '🔇' : '🎵';
        btn.classList.toggle('is-off', audio.paused);
    }

    // 浏览器规定：必须先有一次点击动作才允许出声，
    // 所以挂在弹窗的“Enter the Gallery”按钮上触发。
    function startMusic() {
        if (started) return;
        started = true;
        const p = audio.play();
        if (p && p.catch) p.catch(() => setIcon());
    }

    audio.addEventListener('play', setIcon);
    audio.addEventListener('pause', setIcon);

    // 音乐文件还没放进去时，按钮置灰提示
    audio.addEventListener('error', () => {
        btn.classList.add('is-off');
        btn.title = 'Music file missing: assets/menuet.mp3';
        setIcon();
    });

    btn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(() => {});
        } else {
            audio.pause();
        }
        setIcon();
    });

    const enterBtn = document.getElementById('enter-btn');
    if (enterBtn) enterBtn.addEventListener('click', startMusic);

    setIcon();
}

document.addEventListener('DOMContentLoaded', () => {
    startOrangeRain();
    setupModal();
    setupImageFallback();
    setupMusic();
});