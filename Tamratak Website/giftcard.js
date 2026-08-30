/**
 * giftcard.js - بطاقة الهدية الرقمية
 * Canvas-based live gift card designer with download & WhatsApp share
 */

// ══════════════════════════════════════════════
// TEMPLATES
// ══════════════════════════════════════════════
const TEMPLATES = {
    gold: {
        name: 'ذهبي فاخر',
        bg: ['#3e2723', '#2c1810', '#c5a059'],
        bgType: 'radial',
        accent: '#b8860b',
        text: '#fff8e7',
        sub: '#d4a853',
        border: 'rgba(197,160,89,0.6)',
        decor: '🌴✨🍬',
        pattern: 'lines'
    },
    dark: {
        name: 'أسود فخم',
        bg: ['#080808', '#1a1a2e', '#16213e'],
        bgType: 'linear',
        accent: '#c5a059',
        text: '#f0e6d0',
        sub: '#a89070',
        border: 'rgba(197,160,89,0.4)',
        decor: '⭐💎🌟',
        pattern: 'dots'
    },
    ramadan: {
        name: 'رمضاني',
        bg: ['#0e0820', '#1a0a3e', '#7b2fbf'],
        bgType: 'linear',
        accent: '#f0c040',
        text: '#fff',
        sub: '#c8a0f0',
        border: 'rgba(240,192,64,0.5)',
        decor: '🌙⭐☪️',
        pattern: 'stars'
    },
    nature: {
        name: 'طبيعي أخضر',
        bg: ['#1a2a0a', '#0f1f05', '#2d5a20'],
        bgType: 'linear',
        accent: '#7ecb4a',
        text: '#f0f8e8',
        sub: '#a0c870',
        border: 'rgba(126,203,74,0.5)',
        decor: '🌿🍃🌴',
        pattern: 'leaves'
    },
    rose: {
        name: 'ورد وردي',
        bg: ['#2a0a1a', '#1a0510', '#8b2252'],
        bgType: 'linear',
        accent: '#e87aad',
        text: '#fff',
        sub: '#d090b0',
        border: 'rgba(232,122,173,0.5)',
        decor: '🌹💝✨',
        pattern: 'roses'
    }
};

// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let state = {
    template: 'gold',
    to: '',
    from: '',
    message: '',
    value: ''
};

// ══════════════════════════════════════════════
// CANVAS DRAWING
// ══════════════════════════════════════════════
function drawCard() {
    const canvas = document.getElementById('giftCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 750, H = 450;
    const tpl = TEMPLATES[state.template];

    ctx.clearRect(0, 0, W, H);

    // Background gradient
    let bg;
    if (tpl.bgType === 'radial') {
        bg = ctx.createRadialGradient(W * 0.3, H * 0.3, 0, W * 0.5, H * 0.5, W * 0.8);
        bg.addColorStop(0, tpl.bg[2]);
        bg.addColorStop(0.5, tpl.bg[0]);
        bg.addColorStop(1, tpl.bg[1]);
    } else {
        bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, tpl.bg[0]);
        bg.addColorStop(0.5, tpl.bg[1]);
        bg.addColorStop(1, tpl.bg[2]);
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Decorative pattern (subtle overlay)
    drawPattern(ctx, tpl, W, H);

    // Border glow
    const brd = ctx.createLinearGradient(0, 0, W, H);
    brd.addColorStop(0, tpl.accent);
    brd.addColorStop(0.5, tpl.border);
    brd.addColorStop(1, tpl.accent);
    ctx.strokeStyle = brd;
    ctx.lineWidth = 2.5;
    roundRect(ctx, 12, 12, W - 24, H - 24, 16);
    ctx.stroke();

    // Inner subtle border
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    roundRect(ctx, 22, 22, W - 44, H - 44, 12);
    ctx.stroke();

    // Left decorative strip
    const strip = ctx.createLinearGradient(0, 0, 0, H);
    strip.addColorStop(0, tpl.accent + '40');
    strip.addColorStop(0.5, tpl.accent + '20');
    strip.addColorStop(1, tpl.accent + '40');
    ctx.fillStyle = strip;
    ctx.fillRect(35, 35, 4, H - 70);

    // Brand area (right side)
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.font = 'bold 90px Tajawal, Arial';
    ctx.fillStyle = tpl.accent;
    ctx.textAlign = 'center';
    ctx.fillText('🌴', W * 0.82, H * 0.55);
    ctx.globalAlpha = 1;
    ctx.restore();

    // Brand name
    ctx.font = 'bold 14px Tajawal, Arial';
    ctx.fillStyle = tpl.sub;
    ctx.textAlign = 'right';
    ctx.fillText('تمرتك للتمور الفاخرة', W - 50, 55);

    // Gift badge
    const giftX = 60, giftY = 45;
    ctx.fillStyle = tpl.accent;
    ctx.font = 'bold 22px serif';
    ctx.textAlign = 'left';
    ctx.fillText('🎁', giftX, giftY + 20);

    // ── TO label ──
    y = 120;
    ctx.font = 'bold 13px Tajawal, Arial';
    ctx.fillStyle = tpl.sub;
    ctx.textAlign = 'right';
    ctx.fillText('إلى', W - 55, y);

    // TO value
    const toText = state.to || '...';
    ctx.font = 'bold 30px Amiri, serif';
    ctx.fillStyle = tpl.text;
    ctx.textAlign = 'right';
    ctx.fillText(toText, W - 55, y + 38);

    // Accent underline
    const uw = Math.min(ctx.measureText(toText).width + 20, 300);
    const ux = W - 55;
    ctx.fillStyle = tpl.accent;
    ctx.fillRect(ux - uw, y + 44, uw, 2);

    // ── MESSAGE ──
    y = 215;
    const msg = state.message || 'سعداء بتقديم هذه الهدية الفاخرة إليك..';
    ctx.font = '18px Amiri, serif';
    ctx.fillStyle = tpl.text;
    ctx.globalAlpha = 0.9;
    ctx.textAlign = 'right';
    wrapText(ctx, msg, W - 55, y, W - 100, 26);
    ctx.globalAlpha = 1;

    // ── FROM label ──
    ctx.font = 'bold 13px Tajawal, Arial';
    ctx.fillStyle = tpl.sub;
    ctx.textAlign = 'right';
    ctx.fillText('مع تحيات', W - 55, H - 90);
    ctx.font = 'bold 22px Amiri, serif';
    ctx.fillStyle = tpl.accent;
    ctx.fillText(state.from || '..', W - 55, H - 62);

    // ── VALUE badge (optional) ──
    if (state.value && parseFloat(state.value) > 0) {
        const val = parseFloat(state.value).toFixed(0);
        ctx.save();
        const bx = 55, by = H - 95, bw = 110, bh = 48;
        ctx.fillStyle = tpl.accent;
        roundRect(ctx, bx, by, bw, bh, 24);
        ctx.fill();
        ctx.font = 'bold 13px Tajawal, Arial';
        ctx.fillStyle = '#1a0f05';
        ctx.textAlign = 'center';
        ctx.fillText('قيمة الهدية', bx + bw / 2, by + 17);
        ctx.font = 'bold 20px Tajawal, Arial';
        ctx.fillText(`${val} ج`, bx + bw / 2, by + 38);
        ctx.restore();
    }

    // ── Decorative emojis ──
    ctx.font = '26px serif';
    ctx.textAlign = 'left';
    ctx.globalAlpha = 0.55;
    const decorChars = [...tpl.decor];
    decorChars.forEach((ch, i) => {
        ctx.fillText(ch, 55 + i * 36, H - 35);
    });
    ctx.globalAlpha = 1;

    // ── Quote marks ──
    ctx.font = 'bold 80px Georgia, serif';
    ctx.fillStyle = tpl.accent;
    ctx.globalAlpha = 0.08;
    ctx.textAlign = 'right';
    ctx.fillText('"', W - 50, 200);
    ctx.globalAlpha = 1;
}

// ── pattern helpers ──
function drawPattern(ctx, tpl, W, H) {
    ctx.save();
    ctx.globalAlpha = 0.04;
    ctx.strokeStyle = tpl.accent;
    if (tpl.pattern === 'lines') {
        ctx.lineWidth = 1;
        for (let x = 0; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H, H); ctx.stroke(); }
    } else if (tpl.pattern === 'dots') {
        for (let x = 20; x < W; x += 35) for (let y = 20; y < H; y += 35) {
            ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.stroke();
        }
    } else if (tpl.pattern === 'stars') {
        ctx.font = '14px serif'; ctx.textAlign = 'center'; ctx.fillStyle = tpl.accent;
        for (let x = 30; x < W; x += 55) for (let y = 25; y < H; y += 55)
            ctx.fillText('★', x, y);
    }
    ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    if (!text) return;
    const words = text.split(' ');
    let line = '';
    let lines = [];
    for (const word of words) {
        const test = line + (line ? ' ' : '') + word;
        if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
        else line = test;
    }
    if (line) lines.push(line);
    lines = lines.slice(0, 3); // max 3 lines
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
}

let y = 0; // shared y position

// ══════════════════════════════════════════════
// TEMPLATE SWITCHER
// ══════════════════════════════════════════════
function setTemplate(id) {
    state.template = id;
    document.querySelectorAll('.gc-tpl').forEach(el => el.classList.remove('active'));
    document.querySelector(`[data-tpl="${id}"]`)?.classList.add('active');
    drawCard();
}

// ══════════════════════════════════════════════
// UPDATE PREVIEW
// ══════════════════════════════════════════════
function updatePreview() {
    state.to = document.getElementById('gcTo').value.trim();
    state.from = document.getElementById('gcFrom').value.trim();
    state.message = document.getElementById('gcMsg').value.trim();
    state.value = document.getElementById('gcValue').value;
    const count = document.getElementById('charCount');
    if (count) count.textContent = state.message.length;
    drawCard();
}

// ══════════════════════════════════════════════
// QUICK MESSAGES
// ══════════════════════════════════════════════
function setMsg(btn) {
    document.querySelectorAll('.gc-quick-msgs button').forEach(b => b.classList.remove('active-msg'));
    btn.classList.add('active-msg');
    const msgEl = document.getElementById('gcMsg');
    msgEl.value = btn.dataset.msg;
    updatePreview();
}

// ══════════════════════════════════════════════
// DOWNLOAD
// ══════════════════════════════════════════════
function downloadCard() {
    const canvas = document.getElementById('giftCanvas');
    const btn = document.getElementById('downloadBtn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
    btn.disabled = true;
    drawCard();
    setTimeout(() => {
        const link = document.createElement('a');
        link.download = `بطاقة-هدية-عمر-عاصم-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        btn.innerHTML = '<i class="fas fa-check"></i> تم التحميل!';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-download"></i> تحميل صورة';
            btn.disabled = false;
        }, 2500);
    }, 300);
}

// ══════════════════════════════════════════════
// SHARE WHATSAPP
// ══════════════════════════════════════════════
function shareWhatsApp() {
    const to = state.to || 'عزيزي';
    const from = state.from || '';
    const msg = state.message || '';
    const val = state.value ? `\n💰 قيمة الهدية: ${state.value} ج` : '';
    const tplName = TEMPLATES[state.template]?.name || '';
    const text = `🎁 بطاقة هدية رقمية | تمرتك للتمور الفاخرة
━━━━━━━━━━━━━━━━━━━
🎀 إلى: ${to}
${msg ? `\n"${msg}"\n` : ''}
${from ? `✍️ مع تحيات: ${from}` : ''}${val}
━━━━━━━━━━━━━━━━━━━
🌴 تصميم: ${tplName}
📦 لطلب علبة التمور المرفقة: order.html
━━━━━━━━━━━━━━━━━━━`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}

// ══════════════════════════════════════════════
// RESET
// ══════════════════════════════════════════════
function resetCard() {
    document.getElementById('gcTo').value = '';
    document.getElementById('gcFrom').value = '';
    document.getElementById('gcMsg').value = '';
    document.getElementById('gcValue').value = '';
    document.querySelectorAll('.gc-quick-msgs button').forEach(b => b.classList.remove('active-msg'));
    state = { template: state.template, to: '', from: '', message: '', value: '' };
    updatePreview();
}

// ══════════════════════════════════════════════
// STARS BACKGROUND
// ══════════════════════════════════════════════
function initStars() {
    const c = document.getElementById('gcStars');
    if (!c) return;
    for (let i = 0; i < 70; i++) {
        const s = document.createElement('div');
        s.className = 'gc-star-el';
        const sz = Math.random() * 2 + 1;
        s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${sz}px;height:${sz}px;--d:${(Math.random() * 5 + 2).toFixed(1)}s;--del:${(Math.random() * 5).toFixed(1)}s;--op:${(Math.random() * 0.6 + 0.1).toFixed(2)};`;
        c.appendChild(s);
    }
}

// ══════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initStars();
    drawCard();

    // Keyboard input live update
    ['gcTo', 'gcFrom', 'gcMsg', 'gcValue'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updatePreview);
    });
});
