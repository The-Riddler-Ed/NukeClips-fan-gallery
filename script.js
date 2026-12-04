/* ==================================================================
   画师数据：以后加人、改名字、换图，只改这里就够了
   ------------------------------------------------------------------
   id      : 网址里用的编号，用 artist-01、artist-02 这种格式，别用中文
   name    : 显示在卡片和详情页上的名字
   avatar  : 头像路径
   works   : 作品图路径数组，几张写几个；空的就显示占位方块
   message : 老师寄语，可以写中文，换行用 \n
================================================================== */

const ARTISTS = [
    {
        id: 'artist-01',
        name: 'Artist One',
        avatar: 'assets/avatars/avatar-01.png',
        works: [],
        message: 'The artist\'s message will appear here.\n\n— Artist One'
    },
    {
        id: 'artist-02',
        name: 'Artist Two',
        avatar: 'assets/avatars/avatar-02.png',
        works: [],
        message: 'The artist\'s message will appear here.\n\n— Artist Two'
    },
    {
        id: 'artist-03',
        name: 'Artist Three',
        avatar: 'assets/avatars/avatar-03.png',
        works: [],
        message: 'The artist\'s message will appear here.\n\n— Artist Three'
    },
    {
        id: 'artist-04',
        name: 'Artist Four',
        avatar: 'assets/avatars/avatar-04.png',
        works: [],
        message: 'The artist\'s message will appear here.\n\n— Artist Four'
    }
];

/* ================= 橘子雨 ================= */
function startOrangeRain() {
    const box = document.getElementById('orange-rain');
    if (!box) return;

    const COUNT = 28;

    function makeDrop() {
        const drop = document.createElement('div');
        drop.className = 'orange-drop';
        drop.textContent = '🍊';

        const size     = 16 + Math.random() * 22;
        const duration = 7 + Math.random() * 7;
        const delay    = Math.random() * 6;

        drop.style.left = Math.random() * 100 + '%';
        drop.style.fontSize = size + 'px';
        drop.style.animationDuration = duration + 's';
        drop.style.animationDelay = delay + 's';

        box.appendChild(drop);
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

/* ================= 背景配乐（切视图不断） ================= */
function setupMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (!audio || !btn) return;

    let started = false;

    function setIcon() {
        btn.textContent = audio.paused ? '🔇' : '🎵';
        btn.classList.toggle('is-off', audio.paused);
    }

    // 浏览器要求必须有用户点击才能出声，所以挂在「Enter the Gallery」上
    function startMusic() {
        if (started) return;
        started = true;
        const p = audio.play();
        if (p && p.catch) p.catch(() => setIcon());
    }

    audio.addEventListener('play', setIcon);
    audio.addEventListener('pause', setIcon);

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

/* ================= 首屏 GIF 缺图提示 ================= */
function setupHeroFallback() {
    const media = document.querySelector('.hero-media');
    const gif = document.querySelector('.hero-gif');
    if (!media || !gif) return;

    gif.addEventListener('error', () => media.classList.add('is-missing'));
    if (gif.complete && gif.naturalWidth === 0) media.classList.add('is-missing');
}

function firstLetter(name) {
    const clean = String(name).trim();
    return (clean.charAt(0) || '?').toUpperCase();
}

/* ================= 首页画师卡片 ================= */
function renderArtistGrid() {
    const grid = document.getElementById('artist-grid');
    if (!grid) return;

    grid.innerHTML = '';

    ARTISTS.forEach(artist => {
        const card = document.createElement('a');
        card.className = 'artist-card';
        card.href = '#' + artist.id;      // 只改地址栏，不刷新页面，所以音乐不中断
        card.dataset.artist = artist.id;

        const wrap = document.createElement('div');
        wrap.className = 'avatar-wrap';

        const img = document.createElement('img');
        img.className = 'avatar';
        img.alt = artist.name;
        img.addEventListener('error', () => {
            img.style.display = 'none';
            if (!wrap.querySelector('.avatar-letter')) {
                const span = document.createElement('span');
                span.className = 'avatar-letter';
                span.textContent = firstLetter(artist.name);
                wrap.appendChild(span);
            }
        });
        img.src = artist.avatar;
        if (img.complete && img.naturalWidth === 0) img.onerror();

        wrap.appendChild(img);

        const info = document.createElement('div');
        info.className = 'artist-info';

        const name = document.createElement('span');
        name.className = 'artist-name';
        name.textContent = artist.name;
        info.appendChild(name);

        card.appendChild(wrap);
        card.appendChild(info);
        grid.appendChild(card);
    });
}

/* ================= 详情视图渲染 ================= */
function renderArtistView(artist) {
    const avatar = document.getElementById('artist-avatar');
    const letter = document.getElementById('artist-letter');
    const nameEl = document.getElementById('artist-name');
    const noteEl = document.getElementById('artist-note');
    const gallery = document.getElementById('artist-gallery');
    const message = document.getElementById('artist-message');

    nameEl.textContent = artist.name;
    noteEl.textContent = 'LOFTER · fan artist for NukeClips';
    message.textContent = artist.message;

    // 头像
    if (letter) letter.style.display = 'none';
    avatar.style.display = 'block';
    avatar.alt = artist.name;
    avatar.onerror = () => {
        avatar.style.display = 'none';
        if (letter) {
            letter.textContent = firstLetter(artist.name);
            letter.style.display = 'flex';
        }
    };
    avatar.src = artist.avatar;
    if (avatar.complete && avatar.naturalWidth === 0) avatar.onerror();

    // 作品网格
    gallery.innerHTML = '';
    if (artist.works && artist.works.length) {
        artist.works.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Fan art by ' + artist.name;
            gallery.appendChild(img);
        });
    } else {
        for (let i = 0; i < 4; i++) {
            const ph = document.createElement('div');
            ph.className = 'art-placeholder';
            ph.innerHTML = '<span>Works coming soon</span>';
            gallery.appendChild(ph);
        }
    }
}

/* ================= 路由：靠地址栏 # 号切换视图 ================= */
let savedScroll = 0;

function route() {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));
    const artist = ARTISTS.find(a => a.id === id);
    const home = document.getElementById('view-home');
    const detail = document.getElementById('view-artist');

    if (artist) {
        if (detail.classList.contains('hidden')) savedScroll = window.scrollY;

        renderArtistView(artist);
        home.classList.add('hidden');
        detail.classList.remove('hidden');
        window.scrollTo(0, 0);
        document.title = artist.name + ' · NukeClips Fan Art';
    } else {
        detail.classList.add('hidden');
        home.classList.remove('hidden');
        window.scrollTo(0, savedScroll || 0);
        document.title = 'NukeClips · Fan Art Showcase';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    startOrangeRain();
    setupModal();
    setupHeroFallback();
    setupMusic();
    renderArtistGrid();
    route();                              // 支持直接打开 #artist-02 这种链接
    window.addEventListener('hashchange', route);
});