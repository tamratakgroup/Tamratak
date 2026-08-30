/**
 * seasons.js - صفحة المناسبات الموسمية الذكية
 * تكتشف الموسم تلقائياً وتعرض العداد التنازلي والباقات المناسبة
 */

// ══════════════════════════════════════════════
// OCCASIONS DATABASE
// ══════════════════════════════════════════════
const OCCASIONS = [
    {
        id: 'ramadan',
        name: 'رمضان الكريم',
        icon: '🌙',
        desc: 'إفطار وسحور بأشهى التمور الفاخرة المحشوة. زيّن سفرتك وأسعد أهلك في أقدس الشهور.',
        gradient: 'linear-gradient(135deg, #1a0a2e, #2d1b4e)',
        glowColor: 'rgba(120,80,200,0.25)',
        packages: [
            { name: 'باقة إفطار صغيرة', qty: '500 جرام', price: '95 ج' },
            { name: 'باقة إفطار متوسطة', qty: '1 كيلو', price: '165 ج' },
            { name: 'باقة رمضانية فاخرة', qty: '1.5 كيلو', price: '240 ج' },
            { name: 'كرتون رمضان الملكي', qty: '3 كيلو', price: '480 ج' }
        ],
        targetDate: new Date(2026, 1, 28),
        cdLabel: 'الوقت المتبقي لبداية رمضان',
        waMsg: 'السلام عليكم، أريد الاستفسار عن باقات رمضان الكريم 🌙'
    },
    {
        id: 'eid-fitr',
        name: 'عيد الفطر المبارك',
        icon: '🎊',
        desc: 'فرّح أهلك بعيد الفطر بأجمل هدايا التمور الفاخرة التي تُسعد القلوب.',
        gradient: 'linear-gradient(135deg, #1a2a05, #2d4a10)',
        glowColor: 'rgba(100,200,60,0.25)',
        packages: [
            { name: 'بوكس عيد صغير', qty: '500 جرام', price: '85 ج' },
            { name: 'بوكس عيد متوسط', qty: '1 كيلو', price: '150 ج' },
            { name: 'بوكس العيد الفاخر', qty: '1.5 كيلو', price: '220 ج' },
            { name: 'كرتون عيد عائلي', qty: '3 كيلو', price: '420 ج' }
        ],
        targetDate: new Date(2026, 2, 30),
        cdLabel: 'الوقت المتبقي لعيد الفطر',
        waMsg: 'السلام عليكم، أريد طلب باقة عيد الفطر المبارك 🎊'
    },
    {
        id: 'eid-adha',
        name: 'عيد الأضحى المبارك',
        icon: '🐑',
        desc: 'أهدِ الجيران والأقارب تمور فاخرة في أيام التشريق المباركة.',
        gradient: 'linear-gradient(135deg, #1a0f00, #3a2000)',
        glowColor: 'rgba(200,120,20,0.25)',
        packages: [
            { name: 'باقة أضحى كلاسيك', qty: '500 جرام', price: '110 ج' },
            { name: 'باقة أضحى متوسطة', qty: '1 كيلو', price: '180 ج' },
            { name: 'باقة أضحى فاخرة', qty: '1.5 كيلو', price: '260 ج' },
            { name: 'كرتون الأضحى الملكي', qty: '2.5 كيلو', price: '380 ج' }
        ],
        targetDate: new Date(2026, 5, 6),
        cdLabel: 'الوقت المتبقي لعيد الأضحى',
        waMsg: 'السلام عليكم، أريد طلب باقات عيد الأضحى المبارك 🐑'
    },
    {
        id: 'wedding',
        name: 'الأفراح والزفاف',
        icon: '💍',
        desc: 'اجعل حفل زفافك لا يُنسى بتوزيعات تمور فاخرة مميزة. نصنع لك الشكل والكمية التي تريد.',
        gradient: 'linear-gradient(135deg, #1a0515, #2d0a25)',
        glowColor: 'rgba(200,80,180,0.25)',
        packages: [
            { name: 'توزيعة فردية صغيرة', qty: '200 جرام / قطعة', price: '35 ج' },
            { name: 'توزيعة زفاف متوسطة', qty: '500 جرام / قطعة', price: '65 ج' },
            { name: 'صندوق الزفاف', qty: '1 كيلو', price: '180 ج' },
            { name: 'باقة 20 توزيعة', qty: '20 قطعة', price: '1,200 ج' }
        ],
        targetDate: null,
        cdLabel: '',
        waMsg: 'السلام عليكم، أريد الاستفسار عن توزيعات الأفراح والزفاف 💍'
    },
    {
        id: 'graduation',
        name: 'مبروك التخرج',
        icon: '🎓',
        desc: 'احتفل بنجاحك أو نجاح المقربين منك بهدية تمور فاخرة مع رسالة تهنئة مخصصة.',
        gradient: 'linear-gradient(135deg, #001a2a, #003a55)',
        glowColor: 'rgba(30,150,220,0.25)',
        packages: [
            { name: 'بوكس تخرج صغير', qty: '500 جرام + كارت', price: '90 ج' },
            { name: 'بوكس تخرج فاخر', qty: '1 كيلو + طباعة', price: '160 ج' },
            { name: 'طقم التخرج الملكي', qty: '2 كيلو + كارت', price: '280 ج' }
        ],
        targetDate: new Date(new Date().getFullYear(), 4, 1),
        cdLabel: 'الوقت المتبقي لموسم التخرج',
        waMsg: 'السلام عليكم، أريد طلب هدية تخرج مميزة 🎓'
    },
    {
        id: 'birthday',
        name: 'أعياد الميلاد',
        icon: '🎂',
        desc: 'هدية مختلفة وصحية لعيد ميلاد من تحب.. علبة تمور فاخرة مع طباعة الاسم وكارت تهنئة.',
        gradient: 'linear-gradient(135deg, #1a0800, #2d1200)',
        glowColor: 'rgba(240,100,20,0.25)',
        packages: [
            { name: 'بوكس ميلاد صغير', qty: '500 جرام + كارت', price: '80 ج' },
            { name: 'بوكس ميلاد متوسط', qty: '1 كيلو + طباعة', price: '140 ج' },
            { name: 'طقم ميلاد فاخر', qty: '1.5 كيلو + كارت', price: '220 ج' }
        ],
        targetDate: null,
        cdLabel: '',
        waMsg: 'السلام عليكم، أريد طلب هدية عيد ميلاد مميزة 🎂'
    }
];

// ══════════════════════════════════════════════
// SEASON DETECTION
// ══════════════════════════════════════════════
function detectActiveSeason() {
    const now = new Date();
    const m = now.getMonth() + 1, d = now.getDate(), y = now.getFullYear();
    if (y === 2026) {
        if ((m === 2 && d >= 21) || (m === 3 && d <= 28)) return 'ramadan';
        if ((m === 3 && d >= 29) || (m === 4 && d <= 2)) return 'eid-fitr';
        if (m === 6 && d >= 6 && d <= 12) return 'eid-adha';
    }
    if (m >= 5 && m <= 7) return 'graduation';
    return null;
}

// ══════════════════════════════════════════════
// COUNTDOWN HELPERS
// ══════════════════════════════════════════════
function msToTime(ms) {
    if (ms <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    const total = Math.floor(ms / 1000);
    return {
        d: Math.floor(total / 86400),
        h: Math.floor((total % 86400) / 3600),
        m: Math.floor((total % 3600) / 60),
        s: total % 60
    };
}
const p2 = n => String(n).padStart(2, '0');

// ══════════════════════════════════════════════
// HERO
// ══════════════════════════════════════════════
const HERO_CONF = {
    'ramadan': { label: '🌙 رمضان كريم 1447 هـ', title: 'رمضان على الأبواب<br><span class="sn-gold">استعد بأجود التمور</span>', sub: 'باقي أيام قليلة لقدوم رمضان.. اطلب باقتك الآن ونلتزم بموعدك', cd: new Date(2026, 1, 28), cdLabel: 'الوقت المتبقي لبداية رمضان' },
    'eid-fitr': { label: '🎊 عيد الفطر المبارك', title: 'عيد سعيد<br><span class="sn-gold">بأفخر هدايا التمور</span>', sub: 'وزّع البهجة بعلب التمور الفاخرة على أهلك وأحبائك في هذا العيد', cd: null, cdLabel: '' },
    'eid-adha': { label: '🐑 عيد الأضحى المبارك', title: 'كل عام وأنتم بخير<br><span class="sn-gold">وزّع الفرح بالتمور</span>', sub: 'أفرح جيرانك وأهلك بهدية تمور فاخرة في أيام التشريق المباركة', cd: null, cdLabel: '' },
    'graduation': { label: '🎓 موسم التخرج', title: 'مبروك التخرج<br><span class="sn-gold">احتفل بطريقة مميزة</span>', sub: 'أهدِ الخريج هدية لا تُنسى من أجود التمور مع بطاقة تهنئة مخصصة', cd: new Date(new Date().getFullYear(), 4, 1), cdLabel: '' }
};
const DEFAULT_HERO = {
    label: '✨ مناسباتكم الفاخرة',
    title: 'كل مناسبة تستحق<br><span class="sn-gold">أفخر التمور</span>',
    sub: 'من الأعياد والأفراح إلى التخرج وأعياد الميلاد.. لدينا الباقة المثالية لكل لحظة',
    cd: new Date(2026, 1, 28), cdLabel: 'الوقت المتبقي لرمضان الكريم'
};

function initHero() {
    const season = detectActiveSeason();
    const conf = HERO_CONF[season] || DEFAULT_HERO;
    document.getElementById('seasonLabel').innerHTML = conf.label;
    document.getElementById('heroTitle').innerHTML = conf.title;
    document.getElementById('heroSub').textContent = '';
    document.getElementById('heroSub').innerHTML = conf.sub;
    const wrap = document.getElementById('heroCountdown');
    if (conf.cd && conf.cd > new Date()) {
        wrap.innerHTML = `<div class="sn-countdown-label">${conf.cdLabel}</div><div class="sn-countdown" id="heroCd"></div>`;
        const updateCd = () => {
            const t = msToTime(conf.cd - new Date());
            document.getElementById('heroCd').innerHTML = `
                <div class="sn-cd-box"><span class="sn-cd-num">${p2(t.d)}</span><div class="sn-cd-lbl">يوم</div></div>
                <div class="sn-cd-box"><span class="sn-cd-num">${p2(t.h)}</span><div class="sn-cd-lbl">ساعة</div></div>
                <div class="sn-cd-box"><span class="sn-cd-num">${p2(t.m)}</span><div class="sn-cd-lbl">دقيقة</div></div>
                <div class="sn-cd-box"><span class="sn-cd-num">${p2(t.s)}</span><div class="sn-cd-lbl">ثانية</div></div>
            `;
        };
        updateCd();
        setInterval(updateCd, 1000);
    }
}

// ══════════════════════════════════════════════
// RENDER OCCASIONS
// ══════════════════════════════════════════════
function renderOccasions() {
    const activeSeason = detectActiveSeason();
    const grid = document.getElementById('occasionsGrid');
    let delay = 0;

    grid.innerHTML = OCCASIONS.map(occ => {
        const isActive = occ.id === activeSeason;
        delay += 0.1;
        const pkgsHTML = occ.packages.map(p => `
            <div class="sn-pkg">
                <span class="sn-pkg-name">${p.name} <span class="sn-pkg-qty">(${p.qty})</span></span>
                <span class="sn-pkg-price">${p.price}</span>
            </div>
        `).join('');

        const activeBadge = isActive ? `<div class="sn-active-badge">⬤ موسم الآن</div>` : '';
        const now = new Date();
        const hasCd = occ.targetDate && occ.targetDate > now;
        const cdId = `cd-${occ.id}`;
        const cdHTML = hasCd ? `
            <div class="sn-occ-cd-label">${occ.cdLabel}</div>
            <div class="sn-occ-countdown" id="${cdId}">
                <div class="sn-mini-cd"><span class="sn-mini-num">--</span><span class="sn-mini-lbl">يوم</span></div>
                <div class="sn-mini-cd"><span class="sn-mini-num">--</span><span class="sn-mini-lbl">ساعة</span></div>
                <div class="sn-mini-cd"><span class="sn-mini-num">--</span><span class="sn-mini-lbl">دقيقة</span></div>
                <div class="sn-mini-cd"><span class="sn-mini-num">--</span><span class="sn-mini-lbl">ثانية</span></div>
            </div>
        ` : '';

        return `
            <div class="sn-occ-card${isActive ? ' active-season' : ''}" style="animation-delay:${delay}s">
                ${activeBadge}
                <div class="sn-occ-header" style="background:${occ.gradient}">
                    <div class="sn-occ-glow" style="background:radial-gradient(circle,${occ.glowColor},transparent 70%)"></div>
                    <span class="sn-occ-icon">${occ.icon}</span>
                </div>
                <div class="sn-occ-body">
                    <div class="sn-occ-name">${occ.name}</div>
                    <p class="sn-occ-desc">${occ.desc}</p>
                    ${cdHTML}
                    <div class="sn-occ-packages">${pkgsHTML}</div>
                    <a href="https://wa.me/201558438468?text=${encodeURIComponent(occ.waMsg)}"
                       class="sn-occ-btn" target="_blank">
                        <i class="fab fa-whatsapp"></i> اطلب باقة ${occ.name}
                    </a>
                </div>
            </div>
        `;
    }).join('');

    // Run mini countdowns
    setInterval(() => {
        OCCASIONS.forEach(occ => {
            if (!occ.targetDate || occ.targetDate <= new Date()) return;
            const el = document.getElementById(`cd-${occ.id}`);
            if (!el) return;
            const t = msToTime(occ.targetDate - new Date());
            const nums = el.querySelectorAll('.sn-mini-num');
            if (nums[0]) nums[0].textContent = p2(t.d);
            if (nums[1]) nums[1].textContent = p2(t.h);
            if (nums[2]) nums[2].textContent = p2(t.m);
            if (nums[3]) nums[3].textContent = p2(t.s);
        });
    }, 1000);
    // trigger first
    OCCASIONS.forEach(occ => {
        if (!occ.targetDate || occ.targetDate <= new Date()) return;
        const el = document.getElementById(`cd-${occ.id}`);
        if (!el) return;
        const t = msToTime(occ.targetDate - new Date());
        const nums = el.querySelectorAll('.sn-mini-num');
        if (nums[0]) nums[0].textContent = p2(t.d);
        if (nums[1]) nums[1].textContent = p2(t.h);
        if (nums[2]) nums[2].textContent = p2(t.m);
        if (nums[3]) nums[3].textContent = p2(t.s);
    });
}

// ══════════════════════════════════════════════
// STARS BACKGROUND
// ══════════════════════════════════════════════
function initStars() {
    const c = document.getElementById('starsBg');
    for (let i = 0; i < 90; i++) {
        const s = document.createElement('div');
        s.className = 'sn-star';
        const sz = Math.random() * 2 + 1;
        const op = (Math.random() * 0.6 + 0.2).toFixed(2);
        s.style.cssText = `
            left:${Math.random() * 100}%;
            top:${Math.random() * 100}%;
            width:${sz}px; height:${sz}px;
            --d:${(Math.random() * 5 + 2).toFixed(1)}s;
            --del:${(Math.random() * 6).toFixed(1)}s;
            --op:${op};
        `;
        c.appendChild(s);
    }
}

// ══════════════════════════════════════════════
// MOBILE MENU
// ══════════════════════════════════════════════
function toggleMenu() {
    const links = document.querySelector('.sn-links');
    const icon = document.getElementById('menuIcon');
    if (!links) return;
    const open = links.style.display === 'flex';
    links.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:64px;right:0;left:0;background:rgba(26,15,5,0.97);padding:1.5rem 2rem;gap:1rem;border-bottom:1px solid rgba(197,160,89,0.2);';
    if (icon) icon.className = open ? 'fas fa-bars' : 'fas fa-times';
}

// ══════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initStars();
    initHero();
    renderOccasions();
    const s = detectActiveSeason();
    if (s === 'ramadan') document.body.classList.add('mode-ramadan');
    if (s === 'eid-fitr') document.body.classList.add('mode-eid-fitr');
    if (s === 'graduation') document.body.classList.add('mode-graduation');
});
