/**
 * ============================================================
 * students.js - صفحة الطالبات | تمرتك
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initBoxesGrid();
    initCustomBuilder();
    loadGallery();
    initScrollAnimations();
    initNavHighlight();
});

// ================================================================
// 1. PARTICLES (Hero Background)
// ================================================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = window.innerWidth < 768 ? 12 : 25;

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        p.style.cssText = `
            width: ${Math.random() * 8 + 3}px;
            height: ${Math.random() * 8 + 3}px;
            left: ${Math.random() * 100}%;
            bottom: -20px;
            animation-duration: ${Math.random() * 10 + 8}s;
            animation-delay: ${Math.random() * 8}s;
            opacity: ${Math.random() * 0.2 + 0.05};
        `;
        container.appendChild(p);
    }
}

// ================================================================
// 2. BOXES DATABASE & GRID
// ================================================================
const BOXES_DATA = [
    // Small Boxes
    {
        id: 'b1', category: 'small',
        name: 'علبة مستطيلة صغيرة',
        desc: 'مناسبة للهدايا الصغيرة والمناسبات اليومية',
        icon: '🎁', size: '500 جرام', price: 75, oldPrice: null,
        badge: 'شائعة', featured: true
    },
    {
        id: 'b2', category: 'small',
        name: 'علبة مربعة صغيرة',
        desc: 'شكل كلاسيك أنيق مناسب للإهداء',
        icon: '📦', size: '500 جرام', price: 80, oldPrice: null,
        badge: null, featured: false
    },
    {
        id: 'b3', category: 'small',
        name: 'علبة دائرية صغيرة',
        desc: 'شكل فريد يلفت الأنظار ومختلف تماماً',
        icon: '🟤', size: '500 جرام', price: 90, oldPrice: 110,
        badge: 'تخفيض', featured: false
    },
    // Medium Boxes
    {
        id: 'b4', category: 'medium',
        name: 'علبة مستطيلة متوسطة',
        desc: 'الأكثر طلباً للمناسبات والأعياد',
        icon: '🎀', size: '1 كيلو', price: 130, oldPrice: null,
        badge: 'الأكثر طلباً', featured: true
    },
    {
        id: 'b5', category: 'medium',
        name: 'علبة مربعة متوسطة',
        desc: 'تصميم راقٍ يناسب الهدايا الرسمية',
        icon: '📦', size: '1 كيلو', price: 140, oldPrice: null,
        badge: null, featured: false
    },
    {
        id: 'b6', category: 'medium',
        name: 'علبة قلب متوسطة',
        desc: 'للعزيزين والمميزين في حياتك',
        icon: '💝', size: '1 كيلو', price: 160, oldPrice: null,
        badge: 'فاخرة', featured: true
    },
    // Large Boxes
    {
        id: 'b7', category: 'large',
        name: 'علبة مستطيلة كبيرة',
        desc: 'للعزومات والمناسبات الكبيرة والعائلية',
        icon: '🎊', size: '1.5 كيلو', price: 200, oldPrice: null,
        badge: null, featured: false
    },
    {
        id: 'b8', category: 'large',
        name: 'علبة مربعة كبيرة',
        desc: 'وقار وأناقة في علبة كبيرة مبهجة',
        icon: '🏆', size: '1.5 كيلو', price: 210, oldPrice: null,
        badge: null, featured: false
    },
    {
        id: 'b9', category: 'large',
        name: 'علبة سداسية كبيرة',
        desc: 'شكل فريد ومميز للمناسبات الاستثنائية',
        icon: '⭐', size: '1.5 كيلو', price: 230, oldPrice: 270,
        badge: 'حصرية', featured: true
    },
    // Cartons
    {
        id: 'b10', category: 'carton',
        name: 'كرتون هدايا كلاسيك',
        desc: 'كرتون فاخر يحمل ذكريات لا تُنسى',
        icon: '📫', size: '2 كيلو', price: 300, oldPrice: null,
        badge: null, featured: false
    },
    {
        id: 'b11', category: 'carton',
        name: 'كرتون فاخر مزدوج',
        desc: 'طبقتان من التمور الفاخرة في كرتون ملكي',
        icon: '👑', size: '3-4 كيلو', price: 450, oldPrice: null,
        badge: 'ملكي', featured: true
    }
];

let currentFilter = 'all';

// ── RATINGS SYSTEM ──────────────────────────────────────────
const RATINGS_KEY = 'omar_box_ratings';

function getRatings() {
    try { return JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}'); } catch { return {}; }
}

function saveRating(boxId, star) {
    const all = getRatings();
    if (!all[boxId]) all[boxId] = { total: 0, count: 0, userRated: false };
    if (!all[boxId].userRated) {
        all[boxId].total += star;
        all[boxId].count += 1;
        all[boxId].userRated = true;
    } else {
        // Allow changing rating: subtract old, add new
        const oldAvg = all[boxId].total / all[boxId].count;
        all[boxId].total = all[boxId].total - oldAvg + star;
    }
    localStorage.setItem(RATINGS_KEY, JSON.stringify(all));
    return all[boxId];
}

function getBoxRating(boxId) {
    const all = getRatings();
    const r = all[boxId];
    if (!r || r.count === 0) return { avg: 4.8, count: Math.floor(Math.random() * 30) + 15, userRated: false };
    return { avg: r.total / r.count, count: r.count, userRated: r.userRated };
}

function buildStarsHTML(boxId) {
    const r = getBoxRating(boxId);
    const avg = Math.round(r.avg * 10) / 10;
    const filled = Math.round(avg);
    const starsHTML = [1, 2, 3, 4, 5].map(i => `
        <span class="s-star${i <= filled ? ' filled' : ''}"
              onclick="rateBox('${boxId}', ${i})"
              onmouseenter="hoverStar(this, ${i}, '${boxId}')"
              onmouseleave="unhoverStar('${boxId}')"
              data-star="${i}">★</span>
    `).join('');
    return `
        <div class="s-ratings" id="rating-${boxId}">
            <div class="s-stars-row">${starsHTML}</div>
            <div class="s-rating-info">
                <span class="s-avg">${avg.toFixed(1)}</span>
                <span class="s-count">(${r.count} تقييم)</span>
                ${r.userRated ? '<span class="s-rated-badge"><i class="fas fa-check-circle"></i> قيّمت</span>' : ''}
            </div>
        </div>
    `;
}

function rateBox(boxId, star) {
    const data = saveRating(boxId, star);
    const el = document.getElementById(`rating-${boxId}`);
    if (!el) return;
    const avg = data.total / data.count;
    const filled = Math.round(avg);
    el.querySelectorAll('.s-star').forEach((s, i) => {
        s.classList.toggle('filled', i < filled);
        s.classList.add('rated-now');
    });
    el.querySelector('.s-avg').textContent = avg.toFixed(1);
    el.querySelector('.s-count').textContent = `(${data.count} تقييم)`;
    if (!el.querySelector('.s-rated-badge')) {
        el.querySelector('.s-rating-info').insertAdjacentHTML('beforeend',
            '<span class="s-rated-badge"><i class="fas fa-check-circle"></i> شكراً!</span>');
    }
    // Pulse animation
    el.classList.add('rating-pulse');
    setTimeout(() => el.classList.remove('rating-pulse'), 600);
}

function hoverStar(starEl, num, boxId) {
    const el = document.getElementById(`rating-${boxId}`);
    if (!el) return;
    el.querySelectorAll('.s-star').forEach((s, i) => {
        s.classList.toggle('hover-fill', i < num);
    });
}

function unhoverStar(boxId) {
    const el = document.getElementById(`rating-${boxId}`);
    if (!el) return;
    el.querySelectorAll('.s-star').forEach(s => s.classList.remove('hover-fill'));
}
// ────────────────────────────────────────────────────────────

function initBoxesGrid() {
    renderBoxes('all');
}

function renderBoxes(category) {
    const grid = document.getElementById('boxesGrid');
    if (!grid) return;

    const filtered = category === 'all'
        ? BOXES_DATA
        : BOXES_DATA.filter(b => b.category === category);

    grid.innerHTML = filtered.map(box => `
        <div class="s-box-card s-fade-in" data-category="${box.category}">
            <div class="s-box-img">
                <span style="font-size: 4.5rem">${box.icon}</span>
                ${box.badge ? `<span class="s-box-badge">${box.badge}</span>` : ''}
            </div>
            <div class="s-box-info">
                <h3>${box.name}</h3>
                <p class="s-box-desc">${box.desc}</p>
                ${buildStarsHTML(box.id)}
                <div class="s-box-meta">
                    <span class="s-box-size"><i class="fas fa-weight-hanging"></i> ${box.size}</span>
                    <div>
                        ${box.oldPrice ? `<span class="s-box-old-price">${box.oldPrice} ج</span>` : ''}
                        <span class="s-box-price">${box.price} ج</span>
                    </div>
                </div>
            </div>
            <button class="s-card-order-btn" onclick="orderBox('${box.id}')">
                <i class="fas fa-shopping-bag"></i> اطلبي الآن
            </button>
        </div>
    `).join('');

    // Animate after render
    setTimeout(() => {
        grid.querySelectorAll('.s-fade-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 80);
        });
    }, 50);
}

function filterBoxes(category, btn) {
    currentFilter = category;
    document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderBoxes(category);
}

function orderBox(boxId) {
    const box = BOXES_DATA.find(b => b.id === boxId);
    if (!box) return;

    // Pre-fill the form
    const selectEl = document.getElementById('stuBoxType');
    if (selectEl) {
        // Try to match
        for (let opt of selectEl.options) {
            if (opt.text.includes(box.name.split(' ')[0]) && opt.text.includes(box.name.split(' ')[1] || '')) {
                selectEl.value = opt.value;
                break;
            }
        }
    }

    document.querySelector('#student-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ================================================================
// 3. CUSTOM BUILDER
// ================================================================
const BUILDER_PRICES = {
    shape: { rectangular: 0, square: 0, round: 10, heart: 20, hexagon: 30 },
    size: { small: 75, medium: 130, large: 200, xlarge: 280 },
    extras: { ribbon: 20, name: 25, card: 15, wrap: 30 }
};

const SHAPE_NAMES = { rectangular: 'مستطيلة', square: 'مربعة', round: 'دائرية', heart: 'قلب', hexagon: 'سداسية' };
const SIZE_NAMES = { small: 'صغيرة (500 جرام)', medium: 'متوسطة (1 كيلو)', large: 'كبيرة (1.5 كيلو)', xlarge: 'كبيرة جداً (2 كيلو)' };

let builderState = {
    shape: 'rectangular',
    size: 'small',
    ribbon: false,
    name: false,
    card: false,
    wrap: false
};

function initCustomBuilder() {
    // Shape/size options
    document.querySelectorAll('.s-option-card').forEach(card => {
        card.addEventListener('click', () => {
            const group = card.dataset.group;
            const value = card.dataset.value;

            document.querySelectorAll(`.s-option-card[data-group="${group}"]`)
                .forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            builderState[group] = value;
            updatePricePreview();
        });
    });

    // Checkboxes
    ['ribbon', 'name', 'card', 'wrap'].forEach(key => {
        const chk = document.getElementById('chk' + key.charAt(0).toUpperCase() + key.slice(1));
        if (chk) {
            chk.addEventListener('change', () => {
                builderState[key] = chk.checked;
                updatePricePreview();
            });
        }
    });

    updatePricePreview();
}

function updatePricePreview() {
    const rowsEl = document.getElementById('previewRows');
    const totalEl = document.getElementById('totalPrice');
    if (!rowsEl || !totalEl) return;

    let rows = [];
    let total = 0;

    // Base box
    const shapeExtra = BUILDER_PRICES.shape[builderState.shape] || 0;
    const sizeBase = BUILDER_PRICES.size[builderState.size] || 75;
    const boxTotal = sizeBase + shapeExtra;
    total += boxTotal;
    rows.push({ label: `علبة ${SHAPE_NAMES[builderState.shape]} - ${SIZE_NAMES[builderState.size]}`, price: boxTotal });

    // Extras
    const extras = [
        { key: 'ribbon', label: 'ريبون وزخرفة' },
        { key: 'name', label: 'طباعة الاسم' },
        { key: 'card', label: 'كارت هدية' },
        { key: 'wrap', label: 'تغليف فاخر' }
    ];

    extras.forEach(e => {
        if (builderState[e.key]) {
            const p = BUILDER_PRICES.extras[e.key];
            total += p;
            rows.push({ label: e.label, price: p });
        }
    });

    rowsEl.innerHTML = rows.map(r => `
        <div class="s-preview-row">
            <span>${r.label}</span>
            <span class="s-price">+${r.price} ج</span>
        </div>
    `).join('');

    totalEl.textContent = `${total} ج`;
}

function prefillFormFromBuilder() {
    const shapeLabel = SHAPE_NAMES[builderState.shape];
    const sizeLabel = SIZE_NAMES[builderState.size].split('(')[0].trim();

    const notes = document.getElementById('stuNotes');
    if (notes) {
        const extras = [];
        if (builderState.ribbon) extras.push('ريبون وزخرفة');
        if (builderState.name) extras.push('طباعة الاسم');
        if (builderState.card) extras.push('كارت هدية');
        if (builderState.wrap) extras.push('تغليف فاخر');

        notes.value = `شكل: ${shapeLabel} | مقاس: ${sizeLabel}${extras.length ? ' | إضافات: ' + extras.join('، ') : ''}`;
    }
}

// ================================================================
// 4. GALLERY LOADER (Auto-load from Real img folder via manifest)
// ================================================================
let galleryImages = [];
let currentLbIndex = 0;

async function loadGallery() {
    const grid = document.getElementById('galleryGrid');
    const loading = document.getElementById('galleryLoading');
    const empty = document.getElementById('galleryEmpty');

    try {
        const response = await fetch('gallery-manifest.json?t=' + Date.now());
        if (!response.ok) throw new Error('Manifest not found');

        const manifest = await response.json();
        const images = manifest.images || [];

        if (images.length === 0) {
            loading?.remove();
            empty.style.display = 'block';
            grid.style.display = 'block';
            return;
        }

        loading?.remove();
        gallery_render(images, manifest.folder || 'Real img');

    } catch (err) {
        // Fallback: try loading common image names
        console.log('Gallery manifest not found or empty, using fallback');
        loading?.remove();
        empty.style.display = 'block';
        grid.style.display = 'block';
    }
}

function gallery_render(images, folder) {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    galleryImages = images.map(img => ({
        src: `${folder}/${img}`,
        name: img.split('.')[0].replace(/[-_]/g, ' ')
    }));

    grid.innerHTML = galleryImages.map((img, i) => `
        <div class="s-gallery-item s-fade-in" onclick="openLightbox(${i})">
            <img src="${img.src}" alt="${img.name}" loading="lazy"
                 onerror="this.parentElement.style.display='none'">
            <div class="s-gallery-overlay">
                <span><i class="fas fa-expand"></i> ${img.name}</span>
            </div>
        </div>
    `).join('');

    setTimeout(() => {
        grid.querySelectorAll('.s-fade-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 80);
        });
    }, 100);
}

// ================================================================
// 5. LIGHTBOX
// ================================================================
function openLightbox(index) {
    currentLbIndex = index;
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lbImg');
    const caption = document.getElementById('lbCaption');

    lb.classList.add('open');
    img.src = galleryImages[index].src;
    img.alt = galleryImages[index].name;
    if (caption) caption.textContent = galleryImages[index].name;
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox')?.classList.remove('open');
    document.body.style.overflow = '';
}

function lbPrev(e) {
    e.stopPropagation();
    currentLbIndex = (currentLbIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentLbIndex);
}

function lbNext(e) {
    e.stopPropagation();
    currentLbIndex = (currentLbIndex + 1) % galleryImages.length;
    openLightbox(currentLbIndex);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight' && galleryImages.length > 1) lbPrev(e);
    if (e.key === 'ArrowLeft' && galleryImages.length > 1) lbNext(e);
});

// ================================================================
// 6. STUDENT FORM
// ================================================================
function handleStudentForm(e) {
    e.preventDefault();

    const btn = e.target.querySelector('.s-submit-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';

    // Collect data
    const data = {
        name: document.getElementById('stuName').value.trim(),
        phone: document.getElementById('stuPhone').value.trim(),
        city: document.getElementById('stuCity').value.trim(),
        occasion: document.getElementById('stuOccasion').value,
        boxType: document.getElementById('stuBoxType').value,
        quantity: document.getElementById('stuQuantity').value,
        notes: document.getElementById('stuNotes').value.trim()
    };

    // Simulate sending (since no backend - save to localStorage & show success)
    setTimeout(() => {
        // Save to localStorage
        const prev = JSON.parse(localStorage.getItem('student_orders') || '[]');
        prev.push({ ...data, timestamp: new Date().toISOString(), id: Date.now() });
        localStorage.setItem('student_orders', JSON.stringify(prev));

        // Build WhatsApp message
        const waMsg = buildWhatsAppMessage(data);

        // Show success
        document.getElementById('studentForm').style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';

        // Open WhatsApp after short delay
        setTimeout(() => {
            window.open(`https://wa.me/201558438468?text=${encodeURIComponent(waMsg)}`, '_blank');
        }, 1500);

    }, 1200);
}

function buildWhatsAppMessage(data) {
    return `🌟 طلب جديد - صفحة الطالبات | تمرتك
━━━━━━━━━━━━━━━━━━━
👤 الاسم: ${data.name}
📞 الهاتف: ${data.phone}
${data.city ? `📍 المدينة: ${data.city}` : ''}
━━━━━━━━━━━━━━━━━━━
🎁 العلبة المطلوبة: ${data.boxType || 'سيتم التحديد'}
📦 الكمية: ${data.quantity} قطعة
${data.occasion ? `🎉 المناسبة: ${data.occasion}` : ''}
━━━━━━━━━━━━━━━━━━━
${data.notes ? `📝 ملاحظات:\n${data.notes}` : '📝 لا توجد ملاحظات إضافية'}
━━━━━━━━━━━━━━━━━━━
انتظر ردكم الكريم 🙏`;
}

function changeQty(delta) {
    const input = document.getElementById('stuQuantity');
    if (!input) return;
    const newVal = Math.max(1, Math.min(999, parseInt(input.value || 1) + delta));
    input.value = newVal;
}

// ================================================================
// 7. SCROLL ANIMATIONS
// ================================================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.s-fade-in').forEach(el => observer.observe(el));

    // Re-observe after box render (dynamic)
    const boxObserver = new MutationObserver(() => {
        document.querySelectorAll('.s-fade-in:not([data-observed])').forEach(el => {
            el.dataset.observed = '1';
            observer.observe(el);
        });
    });

    const grid = document.getElementById('boxesGrid');
    if (grid) boxObserver.observe(grid, { childList: true });
}

// ================================================================
// 8. NAV HIGHLIGHT & MOBILE MENU
// ================================================================
function toggleMobileMenu() {
    const nav = document.querySelector('.s-nav-links');
    const icon = document.getElementById('menuIcon');
    nav?.classList.toggle('open');
    if (icon) {
        icon.className = nav?.classList.contains('open')
            ? 'fas fa-times' : 'fas fa-bars';
    }
}

function initNavHighlight() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.s-nav-links a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + id) {
                        link.style.color = 'var(--color-accent)';
                    }
                });
            }
        });
    }, { rootMargin: '-30% 0px -30% 0px' });

    sections.forEach(s => observer.observe(s));

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.s-nav-links')?.classList.remove('open');
            const icon = document.getElementById('menuIcon');
            if (icon) icon.className = 'fas fa-bars';
        });
    });
}
