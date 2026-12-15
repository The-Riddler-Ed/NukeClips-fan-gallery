/* ==================================================================
   画师数据：加人、改名字、换图，只改这一块就够了
   ------------------------------------------------------------------
   id      : 网址编号，用 artist-01 这种格式，别用中文
   name    : 显示的名字，中文英文都行
   avatar  : 老师 lofter 头像路径
   works   : 作品数组。图片、GIF 都放这里，数量随便几张；留空显示占位框
             每一项可以只写路径字符串，也可以写 { src, caption } 带说明文字
   memes   : 整活区数组，支持 mp3 / mp4 / 图片，排在 Memes & Chaos 区；留空则整块隐藏
   message : 老师寄语，中文英文都行，换行用 \n
================================================================== */

const ARTISTS = [
    {
        id: 'artist-01',
        name: 'Asuka',
        avatar: 'assets/avatars/asuka-avatars.jpg',
        works: [
            'assets/works/asuka-01.png',
            'assets/works/asuka-02.png',
            'assets/works/asuka-03.gif',
            'assets/works/asuka-04.gif',
            'assets/works/asuka-05.jpg',
            'assets/works/asuka-06.png',
            'assets/works/asuka-07.png',
            'assets/works/asuka-08.png',
            'assets/works/asuka-09.png'
        ],
        memes: [
            "assets/memes/asuka.mp4",
        ],
        message: 'I love watching your videos. Your stories are so entertaining and the animation is incredible. You absolutely deserve a bigger audience, and I really hope you keep making videos. We all love you!\n\n— Asuka'
    },
    {
        id: 'artist-02',
        name: 'Melon',
        avatar: 'assets/avatars/melon-avatars.jpg',
        works: [
            'assets/works/melon-01.jpg',
            'assets/works/melon-02.jpg',
            'assets/works/melon-03.jpg',
            'assets/works/melon-04.jpg',
            'assets/works/melon-05.jpg',
            'assets/works/melon-06.jpg',
            'assets/works/melon-07.jpg',
            'assets/works/melon-08.jpg',
            'assets/works/melon-09.jpg',
            'assets/works/melon-10.jpg',
            'assets/works/melon-11.jpg',
            'assets/works/melon-12.jpg',
            'assets/works/melon-13.jpg',
            'assets/works/melon-14.jpg'
        ],
        memes: [],
        message: "Kindclip, your videos are awesome!\nI'm so glad I got to see all your creations this year.🥺❤️\nHope you keep being nice to this tricky Verity in 2027!👍👍\nI'll stick around to support you and make fanart!🥰💕\n\n— Melon"
    },
    {
        id: 'artist-03',
        name: '制冷空调(Theorist)',
        avatar: 'assets/avatars/zhilengkongtiao-avatars.jpg',
        works: [
            'assets/works/zhilengkongtiao-01.jpg',
            'assets/works/zhilengkongtiao-02.jpg',
            'assets/works/zhilengkongtiao-03.jpg',
            'assets/works/zhilengkongtiao-04.gif',
            'assets/works/zhilengkongtiao-05.gif',
            'assets/works/zhilengkongtiao-06.jpg'
        ],
        memes: [
            "assets/memes/zhilengkongtiao01.mp4",
            "assets/memes/zhilengkongtiao02.mp4",
            "assets/memes/zhilengkongtiao03.mp4",
            "assets/memes/zhilengkongtiao04.mp4",
            "assets/memes/zhilengkongtiao05.mp4",
            "assets/memes/zhilengkongtiao06.mp4",
            "assets/memes/zhilengkongtiao07.mp4"
        ],
        message: "I have been doing secondary creations of the Nuke series for four months! Over this long period, there are many feelings I want to express about Nuke. This is my first time liking a YouTuber so much, and it's also my first attempt to create a series of plot analysis and theoretical videos. Nuke's videos are really great! I hope Nuke will continue to improve and will always support Nuke! (I used machine translation, so the words might sound strange. Sorry.)\n\n— 制冷空调(Theorist)",
    },
    {
        id: 'artist-04',
        name: '执笔',
        avatar: 'assets/avatars/zhibi-avatars.jpg',
        works: [
            'assets/works/zhibi-01.png',
            'assets/works/zhibi-03.png',
            'assets/works/zhibi-02.png'
        ],
        memes: [
            'assets/memes/zhibi.mp4'
        ],
        message: 'Thank you so much for your videos—they bring a lot of joy to your Chinese fans. These videos let me temporarily set aside my anxiety amid my busy studies and laugh from the bottom of my heart. I look forward to more great videos from you. Wishing you all the best! ❤️❤️❤️\n\n— 执笔'
    },
    {
        id: 'artist-05',
        name: 'FlanderFreak',
        avatar: 'assets/avatars/flanderfreak-avatars.jpg',
        works: [
            'assets/works/flanderfreak-01.gif',
            'assets/works/flanderfreak-02.gif',
            'assets/works/flanderfreak-03.jpg',
            'assets/works/flanderfreak-04.jpg',
            'assets/works/flanderfreak-05.jpg',
            'assets/works/flanderfreak-06.jpg',
            'assets/works/flanderfreak-07.jpg'
        ],
        memes: [],
        message: 'We all love you ^3^!\n\n— FlanderFreak'
    },
    {
        id: 'artist-06',
        name: '音灵QAQ',
        avatar: 'assets/avatars/yinlingqaq-avatars.jpg',
        works: [
            'assets/works/yinlingqaq-01.jpg',
            'assets/works/yinlingqaq-02.jpg',
            'assets/works/yinlingqaq-03.jpg',
            'assets/works/yinlingqaq-04.jpg'
        ],
        memes: [],
        message: 'I really love nukeclips\' videos, I always laugh so much! Also, I hope nuke and pama will mess with verity more in the future, I really love watching you three together!\n\n— 音灵QAQ'
    },
    {
        id: 'artist-07',
        name: 'Nicotine3673',
        avatar: 'assets/avatars/nicotine3673-avatars.jpg',
        works: [
            'assets/works/nicotine3673-01.jpg',
            'assets/works/nicotine3673-02.jpg',
            'assets/works/nicotine3673-03.jpg',
            'assets/works/nicotine3673-04.jpg',
            'assets/works/nicotine3673-05.jpg'
        ],
        memes: [
            'assets/memes/nicotine367301.mp4',
            'assets/memes/nicotine367302.mp4'
        ],
        message: 'Я так счастлив! Я здесь, прямо сейчас я словно обезьяна, привязанная к ракете, и надеюсь, что ударная волна от полёта в космос не превратит мои конечности в кучу грязи. Я чуть c ума не сошёл, рисуя всё это! B космосе y меня не хватит кислорода! Ааааааааааааааааааа!\n\n— Nicotine3673'
    },
    {
        id: 'artist-08',
        name: 'K-baby',
        avatar: 'assets/avatars/k-baby-avatars.jpg',
        works: [
            'assets/works/k-baby-01.jpg',
            'assets/works/k-baby-02.jpg',
            'assets/works/k-baby-03.jpg',
            'assets/works/k-baby-04.jpg',
            'assets/works/k-baby-05.jpg',
            'assets/works/k-baby-06.jpg',
            'assets/works/k-baby-07.jpg',
            'assets/works/k-baby-08.jpg',
            'assets/works/k-baby-09.jpg',
            'assets/works/k-baby-10.jpg',
            'assets/works/k-baby-11.jpg',
            'assets/works/k-baby-12.jpg',
            'assets/works/k-baby-13.jpg',
            'assets/works/k-baby-14.jpg',
            'assets/works/k-baby-15.jpg',
            'assets/works/k-baby-16.jpg',
            'assets/works/k-baby-17.jpg',
            'assets/works/k-baby-18.jpg',
            'assets/works/k-baby-19.jpg',
            'assets/works/k-baby-20.jpg',
            'assets/works/k-baby-21.jpg',
            'assets/works/k-baby-22.jpg'
            
        ],
        memes: [],
        message: 'Hi, Nuke. The greatest architect, the funniest kindclips. I love your videos, and wishing you happiness every day.\n\n— K-baby'
    },
    {
        id: 'artist-09',
        name: 'Streamer.4th(辰)',
        avatar: 'assets/avatars/chen-avatars.jpg',
        works: [
            'assets/works/chen-01.jpg',
            'assets/works/chen-02.jpg',
            'assets/works/chen-03.jpg',
            'assets/works/chen-04.jpg'
        ],
        memes: [],
        message: 'Happy every day! We will always support you!\n\n— Streamer.4th(辰)'
    },
    {
        id: 'artist-10',
        name: '死人不在棺材',
        avatar: 'assets/avatars/siren-avatars.jpg',
        works: [
            'assets/works/siren-01.jpg'
        ],
        memes: [
            'assets/memes/siren01.mp4',
            'assets/memes/siren02.mp4',
            'assets/memes/siren03.mp4'
        ],
        message: 'nukeclips最高です!比べものにならない存在です!\n\n— 死人不在棺材'
    },
    {
        id: 'artist-11',
        name: '海洋生物糜',
        avatar: 'assets/avatars/haiyangshengwumi-avatars.jpg',
        works: [
            'assets/works/haiyangshengwumi-01.jpg',
            'assets/works/haiyangshengwumi-02.jpg',
            'assets/works/haiyangshengwumi-03.jpg',
            'assets/works/haiyangshengwumi-04.jpg'
            
        ],
        memes: [],
        message: 'I hope the kind nuke is happy every day! May life go well🥹💗\n\n— 海洋生物糜'
    },
    {
        id: 'artist-12',
        name: '诺海nuohai',
        avatar: 'assets/avatars/nuohai-avatars.jpg',
        works: [
            'assets/works/nuohai-01.jpg',
            'assets/works/nuohai-02.jpg',
            'assets/works/nuohai-03.jpg',
            'assets/works/nuohai-04.gif',
            'assets/works/nuohai-05.gif'
            
        ],
        memes: [],
        message: 'I really like your video!Nuke!!!!!❤️ When you make a video every time, I would be very excited! Your video make me so happy!🥰 Your video with verity is my favorite. Last, wish you a Merry 🌹✨ Christmas!✨🌹\n\n— 诺海nuohai'
    },
    {
        id: 'artist-13',
        name: '末地烛',
        avatar: 'assets/avatars/modizhu-avatars.png',
        works: [
            'assets/works/modizhu-01.png',
            'assets/works/modizhu-02.png',
            'assets/works/modizhu-03.png',
            'assets/works/modizhu-04.png',
            'assets/works/modizhu-05.png'
            
        ],
        memes: [],
        message: "Nuke is full of wisdom. Nuke is like life itself. Every human being makes mistakes, but Nuke does not. Nuke's art is supreme, and Nuke's aesthetic vision is boundless. Every word and gesture of Nuke reveals kindness and wisdom. Nuke will be praised by the world forever. Nuke, I love you.\n\n— 末地烛"
    },
    {
        id: 'artist-14',
        name: 'ArtisTodd',
        avatar: 'assets/avatars/todd-avatars.jpg',
        works: [
            'assets/works/todd-01.jpg'
        ],
        memes: [],
        message: 'why verity so ugly😭\n\n— ArtisTodd'
    },
    {
        id: 'artist-15',
        name: 'Fallingcat',
        avatar: 'assets/avatars/fc-avatars.jpg',
        works: [
            'assets/works/fc-01.png',
            'assets/works/fc-02.png',
            'assets/works/fc-03.png',
            'assets/works/fc-04.png'
            
            

        ],
        memes: [],
        message: 'Keep showing off your violent tendencies and architectural skills. I like watching you destroy things👍👍👍\n\n— Fallingcat'
    },
    {
        id: 'artist-16',
        name: 'Mr.Forgettable',
        avatar: 'assets/avatars/forgettable-avatars.jpg',
        works: [
            'assets/works/forgettable-01.jpg'
        ],
        memes: [],
        message: 'I think your work is very interesting; I really like it!I hope you pay attention to your health while creating.In any case, we will always support you.We love you!\n\n— Mr.Forgettable'
    },
    {
        id: 'artist-17',
        name: '归零',
        avatar: 'assets/avatars/guiling-avatars.png',
        works: [
            'assets/works/guiling-01.png',
            'assets/works/guiling-02.png',
            'assets/works/guiling-03.png',
            'assets/works/guiling-04.png',
            'assets/works/guiling-05.png',
            'assets/works/guiling-06.png',
            'assets/works/guiling-07.png',
            'assets/works/guiling-08.png',
            'assets/works/guiling-09.png',
            'assets/works/guiling-10.png'
        ],
        memes: [],
        message: "Hey NukeClips! I'm so glad you get to see this message, and I'm really happy to take part in this event ^∀^ My English grades are absolutely terrible, so I used machine translation (Hmm, I hope it won't affect your viewing experience). I love you so much!! The way you talk is so entertaining, haha, and you have such a strong, unique personal style ww. Your builds are also really deep and meaningful. On the topic: what is true philosophy? When will you come to Bilibili? My friends and I really want to watch your videos sooner! I'll keep working hard to draw more and better pictures! Go for it, Nuke! We'll always support you!! Everything for NukeClips!!!\n\n(I thought about it for such a long time and still decided to go with this version ww. Even if there's something I want to add later, I won't be able to, haha :)\n\n— 归零"
    },
    {
        id: 'artist-18',
        name: 'to',
        avatar: 'assets/avatars/to-avatars.jpg',
        works: [
            'assets/works/to-01.png',
            'assets/works/to-02.png'
        ],
        memes: [],
        message: 'Happy everyday!\n\n— to'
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

        // 头像没给之前，直接显示名字首字母
        const showLetter = () => {
            img.style.display = 'none';
            if (!wrap.querySelector('.avatar-letter')) {
                const span = document.createElement('span');
                span.className = 'avatar-letter';
                span.textContent = firstLetter(artist.name);
                wrap.appendChild(span);
            }
        };

        const img = document.createElement('img');
        img.className = 'avatar';
        img.alt = artist.name;
        img.addEventListener('error', showLetter);

        if (artist.avatar) {
            img.src = artist.avatar;
        } else {
            showLetter();
        }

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
    const showLetter = () => {
        avatar.style.display = 'none';
        if (letter) {
            letter.textContent = firstLetter(artist.name);
            letter.style.display = 'flex';
        }
    };

    if (letter) letter.style.display = 'none';
    avatar.style.display = 'block';
    avatar.alt = artist.name;
    avatar.onerror = showLetter;

    if (artist.avatar) {
        avatar.src = artist.avatar;
    } else {
        avatar.removeAttribute('src');
        showLetter();
    }

    // 作品区：瀑布流，图片/GIF 都行，几张都行
    gallery.innerHTML = '';
    const works = normalizeList(artist.works);
    if (works.length) {
        works.forEach((item, i) => {
            gallery.appendChild(buildArtItem(item, artist, works, i));
        });
    } else {
        for (let i = 0; i < 4; i++) {
            const ph = document.createElement('div');
            ph.className = 'art-placeholder';
            ph.innerHTML = '<span>Works coming soon</span>';
            gallery.appendChild(ph);
        }
    }

    // Meme 区：图片、mp3、mp4 都能放，没有就整块隐藏
    const memeSection = document.getElementById('meme-section');
    const memeWall = document.getElementById('artist-memes');
    memeWall.innerHTML = '';
    const memes = normalizeList(artist.memes);
    const imageMemes = memes.filter(m => !isAudio(m.src) && !isVideo(m.src));

    if (memes.length) {
        memeSection.classList.remove('hidden');
        memes.forEach(item => {
            memeWall.appendChild(buildMemeCard(item, artist, imageMemes));
        });
    } else {
        memeSection.classList.add('hidden');
    }
}

/* 判断文件类型 */
function isVideo(src) {
    return /\.(mp4|webm|mov|m4v)$/i.test(src);
}

function isAudio(src) {
    return /\.(mp3|wav|ogg|m4a|aac)$/i.test(src);
}

/* 一条 meme：图片走放大、音频走播放器、视频走播放器 */
function buildMemeCard(item, artist, imageMemes) {
    const card = document.createElement('div');
    card.className = 'meme-card';

    const label = document.createElement('div');
    label.className = 'meme-label';

    if (isVideo(item.src) || isAudio(item.src)) {
        const kind = isVideo(item.src) ? '🎬 ' : '🎧 ';
        label.textContent = kind + (item.caption || 'Meme');
        card.appendChild(label);

        const media = document.createElement(isVideo(item.src) ? 'video' : 'audio');
        media.controls = true;
        media.preload = 'none';
        if (media.tagName === 'VIDEO') {
            media.playsInline = true;
            media.setAttribute('playsinline', '');
        }
        media.src = item.src;

        // 播 meme 时让背景乐先让位，播完自动接上
        media.addEventListener('play', duckBackgroundMusic);
        media.addEventListener('ended', restoreBackgroundMusic);
        media.addEventListener('pause', restoreBackgroundMusic);

        card.appendChild(media);
    } else {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption || ('Meme by ' + artist.name);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('click', () => openLightbox(imageMemes, imageMemes.indexOf(item)));
        card.appendChild(img);
    }

    return card;
}

/* 背景乐临时让位 */
let bgWasPlaying = false;

function duckBackgroundMusic() {
    const bg = document.getElementById('bg-music');
    if (!bg) return;
    if (!bg.paused) {
        bgWasPlaying = true;
        bg.pause();
    }
}

function restoreBackgroundMusic() {
    const bg = document.getElementById('bg-music');
    if (!bg) return;
    if (bgWasPlaying) {
        bgWasPlaying = false;
        bg.play().catch(() => {});
    }
}

/* 把 ["a.png", {src:"b.gif", caption:"hi"}] 统一成对象数组 */
function normalizeList(list) {
    if (!list || !list.length) return [];
    return list.map(item => {
        if (typeof item === 'string') return { src: item, caption: '' };
        return { src: item.src, caption: item.caption || '' };
    });
}

function buildArtItem(item, artist, list, index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'art-item';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || ('Fan art by ' + artist.name);
    img.loading = 'lazy';
    img.decoding = 'async';
    btn.appendChild(img);

    if (item.caption) {
        const cap = document.createElement('span');
        cap.className = 'art-caption';
        cap.textContent = item.caption;
        btn.appendChild(cap);
    }

    btn.addEventListener('click', () => openLightbox(list, index));
    return btn;
}

/* ================= 放大查看 ================= */
let lightboxList = [];
let lightboxIndex = 0;

function openLightbox(list, index) {
    lightboxList = list;
    lightboxIndex = index;
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('hidden');
    document.body.classList.add('lightbox-open');
    updateLightbox();
}

function updateLightbox() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;

    const img = document.getElementById('lb-img');
    img.src = item.src;
    img.alt = item.caption || '';

    const multi = lightboxList.length > 1;
    ['lb-prev', 'lb-next'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = multi ? 'flex' : 'none';
    });
}

function stepLightbox(delta) {
    if (!lightboxList.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxList.length) % lightboxList.length;
    updateLightbox();
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.add('hidden');
    document.body.classList.remove('lightbox-open');
    document.getElementById('lb-img').src = '';
}

function setupLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;

    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lb-next').addEventListener('click', () => stepLightbox(1));

    // 点空白处关闭
    lb.addEventListener('click', e => {
        if (e.target === lb) closeLightbox();
    });

    document.addEventListener('keydown', e => {
        if (lb.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
    });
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
    setupLightbox();
    route();                              // 支持直接打开 #artist-02 这种链接
    window.addEventListener('hashchange', route);
});