/* =====================================================
   Omar Assem — Power Enhancements Layer v1
   يُضاف تلقائياً بدون تعديل الكود الأساسي للموقع:
   1) Preloader          2) شريط تقدم القراءة
   3) الوضع الليلي 🌙    4) زر العودة للأعلى
   5) بحث وفلترة المنتجات 6) عرض سريع (Quick View)
   7) إشعارات Toast       8) نسخ رقم التواصل
   9) تحميل الصور المؤجل 10) مشاركة الصفحة
   ===================================================== */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '201558438468';
    var PHONE_DISPLAY = '+201558438468';

    document.addEventListener('DOMContentLoaded', function () {

        /* ---------- Toast System ---------- */
        var toastWrap = document.createElement('div');
        toastWrap.id = 'oa-toast-wrap';
        document.body.appendChild(toastWrap);

        window.oaToast = function (msg, icon) {
            var t = document.createElement('div');
            t.className = 'oa-toast';
            t.innerHTML = '<i class="fas fa-' + (icon || 'check-circle') + '"></i><span></span>';
            t.querySelector('span').textContent = msg;
            toastWrap.appendChild(t);
            requestAnimationFrame(function () { t.classList.add('show'); });
            setTimeout(function () {
                t.classList.remove('show');
                setTimeout(function () { t.remove(); }, 450);
            }, 2600);
        };

        /* ---------- Preloader ---------- */
        var pre = document.createElement('div');
        pre.id = 'oa-preloader';
        pre.innerHTML =
            '<img src="assets/logo-tamratak.png" alt="">' +
            '<div class="preloader-bar"></div>';
        document.body.appendChild(pre);

        function hidePreloader() {
            pre.classList.add('hidden');
            setTimeout(function () { pre.remove(); }, 700);
        }
        if (document.readyState === 'complete') hidePreloader();
        else {
            window.addEventListener('load', hidePreloader);
            setTimeout(hidePreloader, 3500); // safety fallback
        }

        /* ---------- Scroll Progress Bar ---------- */
        var progress = document.createElement('div');
        progress.id = 'oa-progress';
        document.body.appendChild(progress);

        /* ---------- Back To Top ---------- */
        var backTop = document.createElement('button');
        backTop.id = 'oa-backtotop';
        backTop.type = 'button';
        backTop.setAttribute('aria-label', 'العودة للأعلى');
        backTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
        backTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        document.body.appendChild(backTop);

        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                var st = window.pageYOffset || document.documentElement.scrollTop;
                var h = document.documentElement.scrollHeight - window.innerHeight;
                progress.style.width = (h > 0 ? (st / h) * 100 : 0) + '%';
                if (st > 500) backTop.classList.add('show');
                else backTop.classList.remove('show');

                // Navbar shadow on scroll
                var nav = document.querySelector('.navbar');
                if (nav) nav.style.boxShadow = st > 40 ? '0 4px 18px rgba(0,0,0,0.12)' : '';
                ticking = false;
            });
        }, { passive: true });

        /* ---------- Dark Mode (persisted) ---------- */
        var savedTheme = null;
        try { savedTheme = localStorage.getItem('oa-theme'); } catch (e) { }
        if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

        var themeBtn = document.createElement('button');
        themeBtn.className = 'oa-theme-toggle';
        themeBtn.type = 'button';
        themeBtn.title = 'تبديل الوضع الليلي / النهاري';
        renderThemeIcon();

        var menuToggleEl = document.querySelector('.navbar .menu-toggle');
        var navbarContainer = document.querySelector('.navbar .container') ||
            document.querySelector('.s-navbar .s-container') ||
            document.querySelector('.sn-navbar .container') ||
            document.querySelector('.gc-navbar .container');
        if (navbarContainer) {
            var navUl = navbarContainer.querySelector('.nav-links') ||
                navbarContainer.querySelector('.s-nav-links') ||
                navbarContainer.querySelector('ul');
            if (navUl) navbarContainer.insertBefore(themeBtn, navUl);
            else navbarContainer.appendChild(themeBtn);
        }

        themeBtn.addEventListener('click', function () {
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
            try { localStorage.setItem('oa-theme', isDark ? 'light' : 'dark'); } catch (e) { }
            renderThemeIcon();
            oaToast(isDark ? 'تم التحويل للوضع النهاري ☀️' : 'أهلاً بك في الوضع الليلي 🌙',
                isDark ? 'sun' : 'moon');
        });

        function renderThemeIcon() {
            var dark = document.documentElement.getAttribute('data-theme') === 'dark';
            themeBtn.innerHTML = '<i class="fas fa-' + (dark ? 'sun' : 'moon') + '"></i>';
        }

        /* ---------- Product Search + Filters + Quick View data ---------- */
        var productsSection = document.getElementById('products');
        var productGrid = productsSection ? productsSection.querySelector('.product-grid') : null;

        if (productsSection && productGrid) {
            // Read product data from cards (no HTML changes needed)
            var products = [];
            var cards = productGrid.querySelectorAll('.product-card');
            cards.forEach(function (card) {
                var h3 = card.querySelector('h3');
                var p = card.querySelector('p');
                var img = card.querySelector('img');
                products.push({
                    card: card,
                    name: h3 ? h3.textContent.trim() : '',
                    desc: p ? p.textContent.trim() : '',
                    img: img ? img.src : ''
                });
            });

            // Toolbar
            var toolbar = document.createElement('div');
            toolbar.className = 'oa-toolbar';
            toolbar.innerHTML =
                '<div class="oa-search-wrap">' +
                '<i class="fas fa-search"></i>' +
                '<input type="text" id="oa-product-search" placeholder="ابحث عن منتجك المفضل..." aria-label="بحث في المنتجات">' +
                '</div>' +
                '<div class="oa-filters">' +
                '<button type="button" class="oa-filter-btn active" data-filter="all">الكل</button>' +
                '<button type="button" class="oa-filter-btn" data-filter="nuts">مكسرات</button>' +
                '<button type="button" class="oa-filter-btn" data-filter="sweet">حلويات</button>' +
                '<button type="button" class="oa-filter-btn" data-filter="classic">كلاسيك</button>' +
                '</div>';

            var noResults = document.createElement('p');
            noResults.className = 'oa-no-results';
            noResults.innerHTML = '<i class="fas fa-box-open"></i> لا توجد منتجات مطابقة لبحثك.. جرّب كلمة أخرى';

            productGrid.parentNode.insertBefore(toolbar, productGrid);
            productGrid.appendChild(noResults);

            // Categorize by keywords in the name
            function categoryOf(p) {
                var n = p.name;
                if (/لوز|فستق|جوز ذهبي|كاجو|بندق|فول سوداني|مكسرات|باور/.test(n)) return 'nuts';
                if (/شوكولاتة|عسل|جوز الهند|طحينة/.test(n)) return 'sweet';
                if (/عجوة|ملكي|تشكيلة/.test(n)) return 'classic';
                return 'nuts';
            }
            products.forEach(function (p) { p.cat = categoryOf(p); });

            var activeFilter = 'all';
            var query = '';

            function applyFilters(flashName) {
                var visible = 0;
                products.forEach(function (p) {
                    var okCat = activeFilter === 'all' || p.cat === activeFilter;
                    var okText = !query || p.name.indexOf(query) !== -1 || p.desc.indexOf(query) !== -1;
                    var show = okCat && okText;
                    p.card.classList.toggle('oa-hidden', !show);
                    if (show) {
                        visible++;
                        // Re-trigger reveal animation for hidden->shown cards
                        p.card.classList.remove('visible');
                        void p.card.offsetWidth;
                        p.card.classList.add('visible');
                        if (flashName && p.name.indexOf(flashName) !== -1) {
                            p.card.classList.add('oa-flash');
                            setTimeout(function () { p.card.classList.remove('oa-flash'); }, 2200);
                        }
                    }
                });
                noResults.style.display = visible ? 'none' : 'block';
            }

            var searchInput = document.getElementById('oa-product-search');
            searchInput.addEventListener('input', function () {
                query = this.value.trim();
                applyFilters();
            });

            toolbar.querySelectorAll('.oa-filter-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    toolbar.querySelectorAll('.oa-filter-btn').forEach(function (b) { b.classList.remove('active'); });
                    btn.classList.add('active');
                    activeFilter = btn.getAttribute('data-filter');
                    applyFilters();
                });
            });

            // Deep-link search support: index.html#search=كلمة
            if (location.hash.indexOf('#search=') === 0) {
                var q = decodeURIComponent(location.hash.replace('#search=', ''));
                searchInput.value = q;
                query = q;
                applyFilters(q);
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }

            /* ---------- Quick View Modal ---------- */
            var overlay = document.createElement('div');
            overlay.id = 'oa-modal-overlay';
            overlay.innerHTML =
                '<div class="oa-modal" role="dialog" aria-modal="true">' +
                '<button type="button" class="oa-modal-close" aria-label="إغلاق"><i class="fas fa-times"></i></button>' +
                '<img class="oa-modal-img" src="" alt="">' +
                '<div class="oa-modal-body">' +
                '<h3></h3>' +
                '<p></p>' +
                '<div class="oa-modal-actions">' +
                '<a class="btn btn-primary btn-whatsapp-order" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> اطلب عبر واتساب</a>' +
                '</div></div></div>';
            document.body.appendChild(overlay);

            var mImg = overlay.querySelector('.oa-modal-img'),
                mTitle = overlay.querySelector('h3'),
                mDesc = overlay.querySelector('p'),
                mOrder = overlay.querySelector('.btn-whatsapp-order');

            function openModal(p) {
                mImg.src = p.img;
                mImg.alt = p.name;
                mTitle.textContent = p.name;
                mDesc.textContent = p.desc;
                var msg = encodeURIComponent('مرحباً، أريد طلب: ' + p.name + ' 🌴 من موقع تمرتك');
                mOrder.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg;
                overlay.classList.add('open');
                document.body.style.overflow = 'hidden';
            }

            function closeModal() {
                overlay.classList.remove('open');
                document.body.style.overflow = '';
            }

            overlay.querySelector('.oa-modal-close').addEventListener('click', closeModal);
            overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
            document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

            products.forEach(function (p) {
                var imgWrap = p.card.querySelector('.product-image');
                if (!imgWrap) return;
                p.card.classList.add('oa-clickable');
                imgWrap.addEventListener('click', function () { openModal(p); });
            });
        }

        /* ---------- Copy Contact Number ---------- */
        document.querySelectorAll('.contact-info .contact-link').forEach(function (link) {
            link.setAttribute('title', 'انقر لنسخ الرقم');
            var hint = document.createElement('span');
            hint.className = 'oa-copy-hint';
            hint.innerHTML = '(نسخ)';
            link.appendChild(hint);

            link.addEventListener('click', function (e) {
                e.preventDefault();
                var text = link.querySelector('span:not(.oa-copy-hint)').textContent.trim();
                function done() {
                    oaToast('تم نسخ الرقم: ' + text, 'copy');
                }
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(done).catch(done);
                } else {
                    var ta = document.createElement('textarea');
                    ta.value = text;
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); } catch (err) { }
                    ta.remove();
                    done();
                }
            });
        });

        /* ---------- Share Button (in footer area, floating-safe) ---------- */
        var shareBtn = document.getElementById('oa-backtotop');
        if (navigator.share) {
            document.querySelectorAll('.gifting-content .btn-primary').forEach(function (btn) {
                // keep main CTAs untouched; add long-press share on logo instead
            });
            var logo = document.querySelector('.logo');
            var pressTimer;
            if (logo) {
                logo.addEventListener('touchstart', function () {
                    pressTimer = setTimeout(function () {
                        navigator.share({
                            title: document.title,
                            url: location.href
                        }).catch(function () { });
                    }, 900);
                });
                ['touchend', 'touchmove'].forEach(function (ev) {
                    logo.addEventListener(ev, function () { clearTimeout(pressTimer); });
                });
            }
        }

        /* ---------- Lazy Loading Images ---------- */
        document.querySelectorAll('.product-image img, .hero-image img, img[src^="images/"]').forEach(function (img) {
            img.loading = 'lazy';
            img.decoding = 'async';
            // Fallback: if a product image is missing, show hero image instead
            img.addEventListener('error', function () {
                if (img.src.indexOf('hero.png') === -1) img.src = 'images/hero.png';
            });
        });
    });
})();

/* =====================================================
   Power Pack v2 — سلة الطلبات | المفضلة | تحسينات
   ===================================================== */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '201558438468';
    var STORE_CART = 'oa-cart';
    var STORE_FAVS = 'oa-favs';

    function load(key) {
        try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; }
    }
    function save(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { }
    }

    document.addEventListener('DOMContentLoaded', function () {

        /* ---------- Scroll Spy (active nav link) ---------- */
        var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
        var spySections = [];
        navAnchors.forEach(function (a) {
            var sec = document.querySelector(a.getAttribute('href'));
            if (sec) spySections.push({ link: a, sec: sec });
        });
        if (spySections.length) {
            var spyObs = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) {
                        spySections.forEach(function (s) {
                            s.link.classList.toggle('oa-active-link', s.sec === en.target);
                        });
                    }
                });
            }, { rootMargin: '-40% 0px -55% 0px' });
            spySections.forEach(function (s) { spyObs.observe(s.sec); });
        }

        /* ---------- Product Badges ---------- */
        var grid = document.querySelector('#products .product-grid');
        if (grid) {
            var cards = grid.querySelectorAll('.product-card');
            cards.forEach(function (card, i) {
                var imgWrap = card.querySelector('.product-image');
                if (!imgWrap) return;
                var badge = document.createElement('span');
                if (i < 3) badge.className = 'oa-badge', badge.textContent = '⭐ الأكثر طلباً';
                else if (i === 6) badge.className = 'oa-badge oa-badge-new', badge.textContent = '✨ جديد';
                else return;
                imgWrap.appendChild(badge);
            });
        }

        /* ---------- Favorites (Wishlist) ---------- */
        var favs = load(STORE_FAVS);

        function refreshFavButtons() {
            document.querySelectorAll('.oa-fav-btn').forEach(function (btn) {
                btn.classList.toggle('active', favs.indexOf(btn.dataset.name) !== -1);
                var icon = btn.querySelector('i');
                icon.className = favs.indexOf(btn.dataset.name) !== -1 ? 'fas fa-heart' : 'far fa-heart';
            });
        }

        document.querySelectorAll('.product-card').forEach(function (card) {
            var h3 = card.querySelector('h3');
            var imgWrap = card.querySelector('.product-image');
            if (!h3 || !imgWrap) return;
            var name = h3.textContent.trim();
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'oa-fav-btn';
            btn.dataset.name = name;
            btn.setAttribute('aria-label', 'إضافة للمفضلة');
            btn.innerHTML = '<i class="far fa-heart"></i>';
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                var idx = favs.indexOf(name);
                if (idx === -1) { favs.push(name); oaToast('أضيف "' + name + '" للمفضلة ❤️', 'heart'); }
                else { favs.splice(idx, 1); oaToast('تمت الإزالة من المفضلة', 'heart-crack'); }
                save(STORE_FAVS, favs);
                refreshFavButtons();
            });
            imgWrap.appendChild(btn);
        });
        refreshFavButtons();

        /* ---------- Shopping Cart ---------- */
        var cart = load(STORE_CART);

        var cartBtn = document.createElement('button');
        cartBtn.id = 'oa-cart-btn';
        cartBtn.type = 'button';
        cartBtn.setAttribute('aria-label', 'سلة الطلبات');
        cartBtn.innerHTML = '<i class="fas fa-basket-shopping"></i><span id="oa-cart-count"></span>';
        document.body.appendChild(cartBtn);
        var cartCount = cartBtn.querySelector('#oa-cart-count');

        var overlay = document.createElement('div');
        overlay.id = 'oa-cart-overlay';
        document.body.appendChild(overlay);

        var drawer = document.createElement('aside');
        drawer.id = 'oa-cart-drawer';
        drawer.innerHTML =
            '<div class="oa-cart-head">' +
            '<h3><i class="fas fa-basket-shopping"></i> سلة طلباتك</h3>' +
            '<button type="button" class="oa-cart-close" aria-label="إغلاق"><i class="fas fa-times"></i></button>' +
            '</div>' +
            '<div class="oa-cart-items"></div>' +
            '<div class="oa-cart-foot">' +
            '<div class="oa-cart-total"><span>إجمالي المنتجات:</span><span id="oa-cart-total">0</span></div>' +
            '<a class="btn btn-primary btn-whatsapp-order" target="_blank" rel="noopener">' +
            '<i class="fab fa-whatsapp"></i> إتمام الطلب عبر واتساب</a>' +
            '<button type="button" class="oa-cart-clear"><i class="fas fa-trash-can"></i> تفريغ السلة</button>' +
            '</div>';
        document.body.appendChild(drawer);

        var itemsEl = drawer.querySelector('.oa-cart-items');
        var totalEl = drawer.querySelector('#oa-cart-total');
        var checkoutBtn = drawer.querySelector('.btn-whatsapp-order');

        function renderCart() {
            var count = 0;
            cart.forEach(function (it) { count += it.qty; });
            cartCount.textContent = count;
            cartCount.classList.toggle('show', count > 0);
            totalEl.textContent = count;

            if (!cart.length) {
                itemsEl.innerHTML =
                    '<div class="oa-cart-empty"><i class="fas fa-basket-shopping"></i>' +
                    'سلتك فارغة.. أضف منتجاتك المفضلة من التشكيلة!</div>';
                checkoutBtn.style.display = 'none';
                return;
            }
            checkoutBtn.style.display = '';
            itemsEl.innerHTML = '';
            cart.forEach(function (it, i) {
                var row = document.createElement('div');
                row.className = 'oa-cart-item';
                row.innerHTML =
                    '<img src="' + it.img + '" alt="">' +
                    '<div class="oa-cart-item-info"><h4></h4>' +
                    '<div class="oa-qty">' +
                    '<button type="button" data-act="plus" aria-label="زيادة"><i class="fas fa-plus"></i></button>' +
                    '<span></span>' +
                    '<button type="button" data-act="minus" aria-label="نقصان"><i class="fas fa-minus"></i></button>' +
                    '</div></div>' +
                    '<button type="button" class="oa-cart-item-remove" aria-label="حذف"><i class="fas fa-trash-can"></i></button>';
                row.querySelector('h4').textContent = it.name;
                row.querySelector('.oa-qty span').textContent = it.qty;
                row.querySelector('[data-act="plus"]').addEventListener('click', function () {
                    it.qty++; persist(); renderCart();
                });
                row.querySelector('[data-act="minus"]').addEventListener('click', function () {
                    it.qty--;
                    if (it.qty <= 0) cart.splice(i, 1);
                    persist(); renderCart();
                });
                row.querySelector('.oa-cart-item-remove').addEventListener('click', function () {
                    cart.splice(i, 1); persist(); renderCart();
                });
                itemsEl.appendChild(row);
            });
        }

        function persist() { save(STORE_CART, cart); renderCart(); }

        function addToCart(p) {
            var existing = cart.filter(function (it) { return it.name === p.name; })[0];
            if (existing) existing.qty++;
            else cart.push({ name: p.name, img: p.img, qty: 1 });
            persist();
            cartBtn.classList.remove('oa-bump');
            void cartBtn.offsetWidth;
            cartBtn.classList.add('oa-bump');
            oaToast('أضيف "' + p.name + '" إلى السلة 🛒', 'cart-plus');
        }

        function openDrawer() { drawer.classList.add('open'); overlay.classList.add('open'); }
        function closeDrawer() { drawer.classList.remove('open'); overlay.classList.remove('open'); }

        cartBtn.addEventListener('click', openDrawer);
        drawer.querySelector('.oa-cart-close').addEventListener('click', closeDrawer);
        overlay.addEventListener('click', closeDrawer);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

        drawer.querySelector('.oa-cart-clear').addEventListener('click', function () {
            if (!cart.length) return;
            cart = []; persist();
            oaToast('تم تفريغ السلة', 'trash-can');
        });

        checkoutBtn.addEventListener('click', function () {
            if (!cart.length) return;
            var lines = cart.map(function (it, i) { return (i + 1) + '. ' + it.name + ' × ' + it.qty; });
            var total = cart.reduce(function (s, it) { return s + it.qty; }, 0);
            var msg = '🛒 طلب جديد من موقع تمرتك 🌴\n\n' + lines.join('\n') +
                '\n\nالإجمالي: ' + total + ' منتج';
            checkoutBtn.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
        });

        renderCart();

        // "Add to cart" buttons on every product card
        if (grid) {
            grid.querySelectorAll('.product-card').forEach(function (card) {
                var h3 = card.querySelector('h3');
                var img = card.querySelector('img');
                var info = card.querySelector('.product-info');
                if (!h3 || !info) return;
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'oa-add-cart';
                btn.innerHTML = '<i class="fas fa-cart-plus"></i>أضف للسلة';
                btn.addEventListener('click', function () {
                    addToCart({ name: h3.textContent.trim(), img: img ? img.src : '' });
                });
                info.appendChild(btn);
            });
        }

        // Add-to-cart inside Quick View modal
        var modalActions = document.querySelector('#oa-modal-overlay .oa-modal-actions');
        var modalTitle = document.querySelector('#oa-modal-overlay h3');
        var modalImg = document.querySelector('#oa-modal-overlay .oa-modal-img');
        if (modalActions && modalTitle && modalImg) {
            var mBtn = document.createElement('button');
            mBtn.type = 'button';
            mBtn.className = 'oa-add-cart';
            mBtn.innerHTML = '<i class="fas fa-cart-plus"></i>أضف للسلة';
            mBtn.addEventListener('click', function () {
                addToCart({ name: modalTitle.textContent.trim(), img: modalImg.src });
                closeQuickView();
                openDrawer();
            });
            modalActions.insertBefore(mBtn, modalActions.querySelector('.btn-whatsapp-order'));
        }

        function closeQuickView() {
            var qv = document.getElementById('oa-modal-overlay');
            if (qv) qv.classList.remove('open');
        }

        /* ---------- Testimonials Slider Arrows ---------- */
        var tstSection = document.getElementById('testimonials');
        var tstContainer = document.querySelector('.testimonials-slider-container');
        if (tstSection && tstContainer) {
            var sectionContainer = tstSection.querySelector('.container');
            sectionContainer.style.position = 'relative';

            var prev = document.createElement('button');
            prev.type = 'button';
            prev.className = 'oa-tst-nav oa-tst-prev';
            prev.setAttribute('aria-label', 'السابق');
            prev.innerHTML = '<i class="fas fa-chevron-right"></i>';

            var next = document.createElement('button');
            next.type = 'button';
            next.className = 'oa-tst-nav oa-tst-next';
            next.setAttribute('aria-label', 'التالي');
            next.innerHTML = '<i class="fas fa-chevron-left"></i>';

            function slide(dir) {
                tstContainer.scrollBy({ left: dir * 380, behavior: 'smooth' });
            }
            prev.addEventListener('click', function () { slide(1); });
            next.addEventListener('click', function () { slide(-1); });

            sectionContainer.appendChild(prev);
            sectionContainer.appendChild(next);
        }

        /* ---------- Share Button ---------- */
        var shareFab = document.createElement('button');
        shareFab.id = 'oa-share-btn';
        shareFab.type = 'button';
        shareFab.setAttribute('aria-label', 'مشاركة الموقع');
        shareFab.innerHTML = '<i class="fas fa-share-nodes"></i>';
        document.body.appendChild(shareFab);

        shareFab.addEventListener('click', function () {
            var data = { title: document.title, text: 'تمرتك - تمور فاخرة محشوة 🌴', url: location.href };
            if (navigator.share) {
                navigator.share(data).catch(function () { });
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(location.href).then(function () {
                    oaToast('تم نسخ رابط الموقع 🔗', 'link');
                });
            }
        });

        var backTopSync = document.getElementById('oa-backtotop');
        window.addEventListener('scroll', function () {
            if ((window.pageYOffset || 0) > 500) shareFab.classList.add('show');
            else shareFab.classList.remove('show');
        }, { passive: true });
        if (backTopSync) backTopSync.addEventListener('click', function () { shareFab.classList.remove('show'); });

        /* ---------- Keyboard Shortcuts ---------- */
        document.addEventListener('keydown', function (e) {
            if (e.key === '/' && document.activeElement.tagName !== 'INPUT' &&
                document.activeElement.tagName !== 'TEXTAREA') {
                var search = document.getElementById('oa-product-search');
                if (search) {
                    e.preventDefault();
                    search.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(function () { search.focus(); }, 500);
                }
            }
        });
    });
})();

/* =====================================================
   Power Pack v3 — Chatbot | Voice Search | PWA | FX
   ===================================================== */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '201558438468';

    document.addEventListener('DOMContentLoaded', function () {

        /* ---------- SEO: Structured Data (JSON-LD) ---------- */
        var ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Store',
            'name': 'تمرتك',
            'description': 'تمرتك - تشكيلة راقية من التمور الفاخرة المحشوة بأجود أنواع المكسرات',
            'telephone': '+201558438468',
            'image': 'assets/logo-tamratak.png',
            'priceRange': '$$'
        });
        document.head.appendChild(ld);

        /* ---------- PWA: Service Worker + Manifest ---------- */
        var manifest = document.createElement('link');
        manifest.rel = 'manifest';
        manifest.href = 'manifest.webmanifest';
        document.head.appendChild(manifest);

        var themeMeta = document.createElement('meta');
        themeMeta.name = 'theme-color';
        themeMeta.content = '#3e2723';
        document.head.appendChild(themeMeta);

        if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
            navigator.serviceWorker.register('sw.js').catch(function () { });
        }

        /* ---------- 3D Tilt on Product Cards (subtle) ---------- */
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (window.matchMedia('(hover:hover)').matches && !reduceMotion) {
            document.querySelectorAll('.product-card').forEach(function (card) {
                card.classList.add('oa-tilt');
                card.addEventListener('mousemove', function (e) {
                    var r = card.getBoundingClientRect();
                    var x = (e.clientX - r.left) / r.width - 0.5;
                    var y = (e.clientY - r.top) / r.height - 0.5;
                    card.classList.add('oa-tilting');
                    card.style.transform = 'perspective(900px) rotateY(' + (x * 3) + 'deg) rotateX(' + (-y * 3) + 'deg) translateY(-4px)';
                });
                card.addEventListener('mouseleave', function () {
                    card.classList.remove('oa-tilting');
                    card.style.transform = '';
                });
            });
        }

        /* ---------- Modal Image Zoom ---------- */
        var modalImg = document.querySelector('#oa-modal-overlay .oa-modal-img');
        if (modalImg) {
            modalImg.addEventListener('mousemove', function (e) {
                var r = modalImg.getBoundingClientRect();
                var xPct = ((e.clientX - r.left) / r.width) * 100;
                var yPct = ((e.clientY - r.top) / r.height) * 100;
                modalImg.classList.add('oa-zoomed');
                modalImg.style.transformOrigin = xPct + '% ' + yPct + '%';
                modalImg.style.transform = 'scale(1.9)';
            });
            modalImg.addEventListener('mouseleave', function () {
                modalImg.classList.remove('oa-zoomed');
                modalImg.style.transform = '';
            });
        }

        /* ---------- Confetti FX ---------- */
        var COLORS = ['#c5a059', '#b8860b', '#5d4037', '#a8823d', '#66bb6a', '#e53935'];
        window.oaConfetti = function (originEl) {
            var r = originEl ? originEl.getBoundingClientRect() :
                { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
            for (var i = 0; i < 10; i++) {
                var p = document.createElement('div');
                p.className = 'oa-confetti';
                p.style.left = (r.left + r.width / 2) + 'px';
                p.style.top = (r.top + r.height / 2) + 'px';
                p.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
                p.style.setProperty('--cx', (Math.random() * 240 - 120) + 'px');
                p.style.setProperty('--cr', (Math.random() * 720 - 360) + 'deg');
                if (Math.random() > 0.5) p.style.borderRadius = '50%';
                p.style.animationDelay = (Math.random() * 0.15) + 's';
                document.body.appendChild(p);
                (function (el) { setTimeout(function () { el.remove(); }, 1700); })(p);
            }
        };

        // Hook confetti into add-to-cart
        document.addEventListener('click', function (e) {
            var addBtn = e.target.closest('.oa-add-cart');
            if (addBtn) window.oaConfetti(addBtn);
        });

        /* ---------- Voice Search (Arabic) ---------- */
        var searchWrap = document.querySelector('.oa-search-wrap');
        var searchInput = document.getElementById('oa-product-search');
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (searchWrap && searchInput && SR) {
            var mic = document.createElement('button');
            mic.type = 'button';
            mic.className = 'oa-mic-btn';
            mic.title = 'ابحث بصوتك 🎤';
            mic.setAttribute('aria-label', 'بحث صوتي');
            mic.innerHTML = '<i class="fas fa-microphone"></i>';
            searchWrap.appendChild(mic);

            var rec = null;
            mic.addEventListener('click', function () {
                if (mic.classList.contains('listening')) { rec.stop(); return; }
                rec = new SR();
                rec.lang = 'ar-SA';
                rec.interimResults = false;
                mic.classList.add('listening');
                rec.onresult = function (ev) {
                    var text = ev.results[0][0].transcript;
                    searchInput.value = text;
                    searchInput.dispatchEvent(new Event('input'));
                    oaToast('تم البحث عن: ' + text, 'microphone');
                };
                rec.onend = function () { mic.classList.remove('listening'); };
                rec.onerror = function () {
                    mic.classList.remove('listening');
                    oaToast('تعذر التعرف على الصوت، حاول مرة أخرى', 'microphone-slash');
                };
                rec.start();
                oaToast('أنا أسمعك.. تحدث الآن 🎤', 'microphone');
            });
        }

        /* ---------- Chatbot Assistant ---------- */
        var chatFab = document.createElement('button');
        chatFab.id = 'oa-chat-fab';
        chatFab.type = 'button';
        chatFab.setAttribute('aria-label', 'المساعد الذكي');
        chatFab.innerHTML = '<i class="fas fa-comment-dots"></i><span class="oa-chat-dot"></span>';
        document.body.appendChild(chatFab);

        var chatBox = document.createElement('div');
        chatBox.id = 'oa-chat-box';
        chatBox.innerHTML =
            '<div class="oa-chat-head">' +
            '<img src="assets/logo-tamratak.png" alt="تمرتك">' +
            '<div class="oa-chat-head-titles"><h4>مساعد تمرتك 🤖</h4><span>متصل الآن</span></div>' +
            '<button type="button" class="oa-chat-close" aria-label="إغلاق"><i class="fas fa-times"></i></button>' +
            '</div>' +
            '<div class="oa-chat-msgs"></div>' +
            '<div class="oa-chat-chips"></div>' +
            '<div class="oa-chat-input-row">' +
            '<input type="text" placeholder="اكتب سؤالك هنا..." aria-label="رسالتك">' +
            '<button type="button" class="oa-chat-send" aria-label="إرسال"><i class="fas fa-paper-plane"></i></button>' +
            '</div>';
        document.body.appendChild(chatBox);

        var msgsEl = chatBox.querySelector('.oa-chat-msgs');
        var chipsEl = chatBox.querySelector('.oa-chat-chips');
        var inputEl = chatBox.querySelector('input');

        var CHIPS = [
            { label: '💰 الأسعار', q: 'كم الأسعار' },
            { label: '🚚 التوصيل', q: 'هل يوجد توصيل' },
            { label: '🌿 المكونات', q: 'ما هي المكونات' },
            { label: '🛒 اطلب الآن', q: 'أريد أن أطلب' }
        ];

        var FAQ = [
            {
                keys: ['سعر', 'أسعار', 'اسعار', 'كم', 'تكلفة', 'بكم'],
                a: 'أسعارنا تختلف حسب حجم العلبة والتشكيلة المختارة 🎁\nتقدر تشوف جميع المقاسات والأسعار في صفحة الطالبات، أو كلمنا واتساب مباشرة للعرض الكامل!'
            },
            {
                keys: ['توصيل', 'شحن', 'دليفري', 'ديليفري', 'وصول', 'أوصل'],
                a: 'أيوة، نوصل لجميع المناطق 🚚\nراسلنا على واتساب بمنطقتك وهنأكد لك مدة وشروط التوصيل فوراً.'
            },
            {
                keys: ['مكون', 'طبيعي', 'حافظ', 'صحي', 'خالي'],
                a: 'كل منتجاتنا مكونات طبيعية 100% 🌿\nتمور مختارة بعناية محشوة بأفخر المكسرات، وخالية تماماً من المواد الحافظة.'
            },
            {
                keys: ['طلب', 'اطلب', 'أطلب', 'اشتري', 'أشتري', 'عايز', 'اريد', 'أريد'],
                a: 'تحت أمرك! 🛒\nتقدر تضيف منتجاتك للسلة وتطلب مباشرة عبر واتساب، أو تصفح التشكيلة واطلب من أي منتج.'
            },
            {
                keys: ['هدية', 'هدايا', 'بوكس', 'علبة', 'تغليف'],
                a: 'عندنا بوكسات هدايا بتغليف فاخر يليق بأحلى المناسبات 🎁\nوكمان تقدر تصمم بطاقة هدية رقمية من صفحة "بطاقة هدية"!'
            },
            {
                keys: ['مناسبة', 'رمضان', 'عيد', 'مواسم', 'مناسبات'],
                a: 'لدينا تشكيلات خاصة لكل المناسبات 🌙\nزور صفحة "المناسبات" من القائمة العلوية لاستعراض العروض الموسمية.'
            },
            {
                keys: ['مرحبا', 'أهلا', 'اهلا', 'السلام', 'هلا', 'صباح', 'مساء', 'هاي'],
                a: 'أهلاً وسهلاً بك في تمرتك! 🌴\nاسألني عن الأسعار، التوصيل، المكونات أو أي حاجة تحب تعرفها عن منتجاتنا.'
            },
            {
                keys: ['شكرا', 'شكراً', 'تسلم'],
                a: 'العفو، ده واجبنا! 🌟\nلو احتجت أي حاجة تانية أنا موجود، وفي انتظار طلبك دايماً.'
            },
            {
                keys: ['رقم', 'تواصل', 'اتصال', 'واتس', 'phone'],
                a: 'تقدر تتواصل معنا على الرقم:\n📱 01558438468\nأو اضغط زر الواتساب العائم في أي وقت!'
            }
        ];

        var DEFAULT_REPLIES = [
            'سؤال جميل! 🤔 لأكون دقيق معاك، الأفضل تواصل معنا واتساب مباشرة:\nاضغط "تحدث معنا" بالأسفل.',
            'ممم، مش متأكد فهمت قصدك تماماً 🌴\nجرب تسألني عن الأسعار، التوصيل، أو طريقة الطلب!'
        ];
        var replyIdx = 0;

        function addMsg(text, who) {
            var m = document.createElement('div');
            m.className = 'oa-msg ' + who;
            m.textContent = text;
            msgsEl.appendChild(m);
            msgsEl.scrollTop = msgsEl.scrollHeight;
            return m;
        }

        function botReply(q) {
            var typing = document.createElement('div');
            typing.className = 'oa-msg bot typing';
            typing.innerHTML = '<i></i><i></i><i></i>';
            msgsEl.appendChild(typing);
            msgsEl.scrollTop = msgsEl.scrollHeight;

            var answer = null;
            var lower = q.toLowerCase();
            for (var i = 0; i < FAQ.length; i++) {
                for (var j = 0; j < FAQ[i].keys.length; j++) {
                    if (lower.indexOf(FAQ[i].keys[j]) !== -1) { answer = FAQ[i].a; break; }
                }
                if (answer) break;
            }
            if (!answer) {
                answer = DEFAULT_REPLIES[replyIdx % DEFAULT_REPLIES.length];
                replyIdx++;
            }

            setTimeout(function () {
                typing.remove();
                addMsg(answer, 'bot');
            }, 800 + Math.random() * 600);
        }

        function send(text) {
            text = (text || '').trim();
            if (!text) return;
            addMsg(text, 'user');
            inputEl.value = '';
            botReply(text);
        }

        CHIPS.forEach(function (c) {
            var chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'oa-chip';
            chip.textContent = c.label;
            chip.addEventListener('click', function () { send(c.q); });
            chipsEl.appendChild(chip);
        });

        chatBox.querySelector('.oa-chat-send').addEventListener('click', function () { send(inputEl.value); });
        inputEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(inputEl.value); });
        chatBox.querySelector('.oa-chat-close').addEventListener('click', function () {
            chatBox.classList.remove('open');
        });

        chatFab.addEventListener('click', function () {
            var opening = !chatBox.classList.contains('open');
            chatBox.classList.toggle('open');
            chatFab.querySelector('.oa-chat-dot').style.display = 'none';
            if (opening && !msgsEl.children.length) {
                setTimeout(function () {
                    addMsg('أهلاً بك في تمرتك! 🌴✨\nأنا مساعدك الذكي، اسألني عن أي شيء: الأسعار، التوصيل، المكونات أو إتمام الطلب.', 'bot');
                }, 350);
            }
            if (opening) setTimeout(function () { inputEl.focus(); }, 400);
        });
    });
})();

/* =====================================================
   Power Pack v4 — Analytics | Wheel | Invoice | Extras
   ===================================================== */
(function () {
    'use strict';

    var AKEY = 'oa-analytics';
    var WKEY = 'oa-wheel-done';
    var CKEY = 'oa-discount';

    function loadA() {
        try { return JSON.parse(localStorage.getItem(AKEY)) || {}; } catch (e) { return {}; }
    }
    function saveA(a) {
        try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) { }
    }

    document.addEventListener('DOMContentLoaded', function () {

        /* ---------- Auto Night Theme (only if user never chose) ---------- */
        var chosen = null;
        try { chosen = localStorage.getItem('oa-theme'); } catch (e) { }
        if (!chosen) {
            var h = new Date().getHours();
            if (h >= 19 || h < 7) document.documentElement.setAttribute('data-theme', 'dark');
        }

        /* ---------- Online / Offline Toasts ---------- */
        window.addEventListener('offline', function () {
            oaToast('لا يوجد اتصال بالإنترنت ⛔', 'wifi');
        });
        window.addEventListener('online', function () {
            oaToast('عاد الاتصال بالإنترنت ✅', 'wifi');
        });

        /* ---------- Deep Link: #product=اسم المنتج ---------- */
        if (location.hash.indexOf('#product=') === 0) {
            var pName = decodeURIComponent(location.hash.replace('#product=', ''));
            setTimeout(function () {
                document.querySelectorAll('.product-card').forEach(function (card) {
                    var h3 = card.querySelector('h3');
                    if (h3 && h3.textContent.trim() === pName) {
                        var im = card.querySelector('.product-image');
                        if (im) im.click();
                    }
                });
            }, 1200);
        }

        /* ---------- Analytics Tracker ---------- */
        var A = loadA();
        A.visits = (A.visits || 0) + 1;
        A.views = A.views || {};
        A.adds = A.adds || {};
        A.searches = A.searches || [];
        A.favs = A.favs || {};
        saveA(A);

        function bump(obj, key) { obj[key] = (obj[key] || 0) + 1; saveA(A); }

        // Track quick views (modal opens)
        var qv = document.getElementById('oa-modal-overlay');
        if (qv) {
            new MutationObserver(function () {
                if (qv.classList.contains('open')) {
                    var t = qv.querySelector('h3');
                    if (t) bump(A.views, t.textContent.trim());
                }
            }).observe(qv, { attributes: true, attributeFilter: ['class'] });
        }

        // Track cart adds
        document.addEventListener('click', function (e) {
            if (e.target.closest('.oa-add-cart')) {
                var card = e.target.closest('.product-card');
                var name = 'منتج';
                if (card && card.querySelector('h3')) name = card.querySelector('h3').textContent.trim();
                else {
                    var mt = document.querySelector('#oa-modal-overlay h3');
                    if (mt && document.getElementById('oa-modal-overlay').classList.contains('open')) name = mt.textContent.trim();
                }
                bump(A.adds, name);
            }
            if (e.target.closest('.oa-fav-btn')) {
                var fc = e.target.closest('.product-card');
                if (fc && fc.querySelector('h3')) bump(A.favs, fc.querySelector('h3').textContent.trim());
            }
        });

        // Track searches
        var sInput = document.getElementById('oa-product-search');
        if (sInput) {
            var sTimer;
            sInput.addEventListener('input', function () {
                clearTimeout(sTimer);
                sTimer = setTimeout(function () {
                    var v = sInput.value.trim();
                    if (v.length > 1 && A.searches.indexOf(v) === -1) {
                        A.searches.unshift(v);
                        A.searches = A.searches.slice(0, 30);
                        saveA(A);
                    }
                }, 900);
            });
        }

        /* ---------- Analytics Dashboard (Ctrl+Shift+A أو 3 نقرات على اللوجو) ---------- */
        var anOverlay = document.createElement('div');
        anOverlay.id = 'oa-analytics-overlay';
        anOverlay.innerHTML =
            '<div class="oa-analytics-panel">' +
            '<h3><i class="fas fa-chart-line"></i> لوحة إحصائيات تمرتك</h3>' +
            '<div class="oa-stats-grid">' +
            '<div class="oa-stat-box"><b id="oa-st-visits">0</b><span>زيارة</span></div>' +
            '<div class="oa-stat-box"><b id="oa-st-views">0</b><span>مشاهدة منتج</span></div>' +
            '<div class="oa-stat-box"><b id="oa-st-adds">0</b><span>إضافة للسلة</span></div>' +
            '<div class="oa-stat-box"><b id="oa-st-favs">0</b><span>مفضلة</span></div>' +
            '</div>' +
            '<h4><i class="fas fa-fire"></i> الأكثر مشاهدة</h4><ul class="oa-rank-list" id="oa-rk-views"></ul>' +
            '<h4><i class="fas fa-cart-plus"></i> الأكثر إضافة للسلة</h4><ul class="oa-rank-list" id="oa-rk-adds"></ul>' +
            '<h4><i class="fas fa-magnifying-glass"></i> آخر عمليات البحث</h4><ul class="oa-rank-list" id="oa-rk-search"></ul>' +
            '<div class="oa-analytics-actions">' +
            '<button type="button" class="oa-btn-gold" id="oa-exp-csv"><i class="fas fa-file-csv"></i> تصدير CSV</button>' +
            '<button type="button" class="oa-btn-plain" id="oa-clr-stats"><i class="fas fa-trash-can"></i> تصفير الإحصائيات</button>' +
            '<button type="button" class="oa-btn-plain" id="oa-close-stats"><i class="fas fa-xmark"></i> إغلاق</button>' +
            '</div></div>';
        document.body.appendChild(anOverlay);

        function topN(obj, n) {
            return Object.keys(obj).map(function (k) { return [k, obj[k]]; })
                .sort(function (a, b) { return b[1] - a[1]; }).slice(0, n);
        }

        function renderAnalytics() {
            A = loadA();
            var tv = 0, ta = 0, tf = 0;
            Object.keys(A.views || {}).forEach(function (k) { tv += A.views[k]; });
            Object.keys(A.adds || {}).forEach(function (k) { ta += A.adds[k]; });
            Object.keys(A.favs || {}).forEach(function (k) { tf += A.favs[k]; });
            anOverlay.querySelector('#oa-st-visits').textContent = A.visits || 0;
            anOverlay.querySelector('#oa-st-views').textContent = tv;
            anOverlay.querySelector('#oa-st-adds').textContent = ta;
            anOverlay.querySelector('#oa-st-favs').textContent = tf;

            function fill(id, pairs) {
                var ul = anOverlay.querySelector(id);
                ul.innerHTML = pairs.length
                    ? pairs.map(function (p) { return '<li><span>' + p[0] + '</span><b>' + p[1] + '</b></li>'; }).join('')
                    : '<li><span>لا توجد بيانات بعد</span></li>';
            }
            fill('#oa-rk-views', topN(A.views || {}, 5));
            fill('#oa-rk-adds', topN(A.adds || {}, 5));
            fill('#oa-rk-search', (A.searches || []).slice(0, 6).map(function (s) { return [s, '—']; }));
        }

        function openAnalytics() { renderAnalytics(); anOverlay.classList.add('open'); }
        function closeAnalytics() { anOverlay.classList.remove('open'); }

        anOverlay.addEventListener('click', function (e) { if (e.target === anOverlay) closeAnalytics(); });
        anOverlay.querySelector('#oa-close-stats').addEventListener('click', closeAnalytics);
        anOverlay.querySelector('#oa-clr-stats').addEventListener('click', function () {
            A = { visits: 0, views: {}, adds: {}, searches: [], favs: {} };
            saveA(A); renderAnalytics(); oaToast('تم تصفير الإحصائيات', 'broom');
        });
        anOverlay.querySelector('#oa-exp-csv').addEventListener('click', function () {
            var rows = [['النوع', 'المنتج / البحث', 'العدد']];
            Object.keys(A.views || {}).forEach(function (k) { rows.push(['مشاهدة', k, A.views[k]]); });
            Object.keys(A.adds || {}).forEach(function (k) { rows.push(['إضافة للسلة', k, A.adds[k]]); });
            Object.keys(A.favs || {}).forEach(function (k) { rows.push(['مفضلة', k, A.favs[k]]); });
            (A.searches || []).forEach(function (s) { rows.push(['بحث', s, ''] ); });
            var csv = '\uFEFF' + rows.map(function (r) { return r.join(','); }).join('\n');
            var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'tamratak-stats.csv';
            a.click();
            oaToast('تم تصدير الملف 📄', 'file-csv');
        });

        document.addEventListener('keydown', function (e) {
            if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
                e.preventDefault();
                openAnalytics();
            }
        });

        var logoEl = document.querySelector('.logo');
        if (logoEl) {
            var clicks = 0, clickTimer;
            logoEl.addEventListener('click', function () {
                clicks++;
                clearTimeout(clickTimer);
                clickTimer = setTimeout(function () { clicks = 0; }, 600);
                if (clicks >= 3) { clicks = 0; openAnalytics(); }
            });
        }

        /* ---------- Spin-to-Win Discount Wheel ---------- */
        var SEGMENTS = [5, 10, 15, 20];
        var CODES = { 5: 'TAMRA5', 10: 'TAMRA10', 15: 'TAMRA15', 20: 'TAMRA20' };

        var done = null;
        try { done = localStorage.getItem(WKEY); } catch (e) { }

        var wheelOverlay = document.createElement('div');
        wheelOverlay.id = 'oa-wheel-overlay';
        wheelOverlay.innerHTML =
            '<div class="oa-wheel-modal">' +
            '<button type="button" class="oa-modal-close" aria-label="إغلاق"><i class="fas fa-times"></i></button>' +
            '<h3>🎁 عجلة الحظ تمرتك</h3>' +
            '<p>لفّ العجلة واحصل على خصم فوري على طلبك الأول!</p>' +
            '<div class="oa-wheel-wrap">' +
            '<div class="oa-wheel-pointer"></div>' +
            '<div class="oa-wheel" id="oa-wheel">' +
            '<span class="oa-wheel-label" style="transform:rotate(45deg) translateX(85px)">5%</span>' +
            '<span class="oa-wheel-label" style="transform:rotate(135deg) translateX(85px)">10%</span>' +
            '<span class="oa-wheel-label" style="transform:rotate(225deg) translateX(85px)">15%</span>' +
            '<span class="oa-wheel-label" style="transform:rotate(315deg) translateX(85px)">20%</span>' +
            '</div></div>' +
            '<div class="oa-wheel-result" id="oa-wheel-result">' +
            '🎉 مبروك! كود الخصم الخاص بك:' +
            '<div class="code" id="oa-wheel-code"></div>' +
            '<small>اضغط على الكود لنسخه — سيُطبق تلقائياً عند الطلب عبر واتساب</small>' +
            '</div>' +
            '<button type="button" class="btn btn-primary" id="oa-wheel-spin"><i class="fas fa-dice"></i> لفّ العجلة!</button>' +
            '</div>';
        document.body.appendChild(wheelOverlay);

        var wheel = wheelOverlay.querySelector('#oa-wheel');
        var spinBtn = wheelOverlay.querySelector('#oa-wheel-spin');
        var resultBox = wheelOverlay.querySelector('#oa-wheel-result');
        var codeEl = wheelOverlay.querySelector('#oa-wheel-code');
        var spinning = false;

        function showWheel() {
            if (localStorage.getItem(CKEY)) {
                codeEl.textContent = localStorage.getItem(CKEY);
                resultBox.classList.add('show');
                spinBtn.style.display = 'none';
            }
            wheelOverlay.classList.add('open');
        }
        function hideWheel() { wheelOverlay.classList.remove('open'); }

        wheelOverlay.querySelector('.oa-modal-close').addEventListener('click', hideWheel);
        wheelOverlay.addEventListener('click', function (e) { if (e.target === wheelOverlay) hideWheel(); });

        if (!done) setTimeout(showWheel, 9000);

        spinBtn.addEventListener('click', function () {
            if (spinning) return;
            spinning = true;
            resultBox.classList.remove('show');
            var t = Math.floor(Math.random() * SEGMENTS.length);
            var finalRot = 360 * 5 + (360 - (t * 90 + 45));
            wheel.style.transform = 'rotate(' + finalRot + 'deg)';
            setTimeout(function () {
                var val = SEGMENTS[t];
                var code = CODES[val];
                try {
                    localStorage.setItem(WKEY, '1');
                    localStorage.setItem(CKEY, code);
                } catch (e) { }
                codeEl.textContent = code;
                resultBox.classList.add('show');
                spinBtn.style.display = 'none';
                spinning = false;
                if (window.oaConfetti) window.oaConfetti(spinBtn);
                oaToast('ربحت خصم ' + val + '%! 🎉', 'gift');
            }, 4400);
        });

        codeEl.addEventListener('click', function () {
            var c = codeEl.textContent;
            if (navigator.clipboard) navigator.clipboard.writeText(c).then(function () {
                oaToast('تم نسخ الكود: ' + c, 'copy');
            });
        });

        // Auto-apply discount code to WhatsApp checkout message
        var checkoutBtn = document.querySelector('#oa-cart-drawer .btn-whatsapp-order');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', function () {
                var code = null;
                try { code = localStorage.getItem(CKEY); } catch (e) { }
                if (code && checkoutBtn.href.indexOf('code=') === -1) {
                    checkoutBtn.href += encodeURIComponent('\n\n🎟️ كود الخصم: ' + code);
                }
            }, true);
        }

        /* ---------- Smart Recommendations in Cart ---------- */
        var drawerEl = document.getElementById('oa-cart-drawer');
        var cartFoot = drawerEl ? drawerEl.querySelector('.oa-cart-foot') : null;
        if (drawerEl && cartFoot) {
            var recBox = document.createElement('div');
            recBox.className = 'oa-recommend';
            recBox.innerHTML = '<h5>✨ جرّب أيضاً</h5><div class="oa-recommend-list"></div>';
            drawerEl.insertBefore(recBox, cartFoot);
            var recList = recBox.querySelector('.oa-recommend-list');

            var allProducts = [];
            document.querySelectorAll('#products .product-card').forEach(function (card) {
                var h3 = card.querySelector('h3'), img = card.querySelector('img');
                if (h3 && img) allProducts.push({ name: h3.textContent.trim(), img: img.src });
            });

            function renderRecs() {
                var inCart = {};
                try {
                    (JSON.parse(localStorage.getItem('oa-cart')) || []).forEach(function (it) { inCart[it.name] = 1; });
                } catch (e) { }
                var pool = allProducts.filter(function (p) { return !inCart[p.name]; }).sort(function () { return Math.random() - 0.5; }).slice(0, 4);
                recList.innerHTML = '';
                pool.forEach(function (p) {
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'oa-recommend-item';
                    b.innerHTML = '<img src="' + p.img + '" alt=""><span></span>';
                    b.querySelector('span').textContent = p.name;
                    b.title = 'أضف "' + p.name + '" للسلة';
                    b.addEventListener('click', function () {
                        // reuse the card's own add-to-cart button (v2 handles storage + toast)
                        document.querySelectorAll('#products .product-card').forEach(function (card) {
                            var h3 = card.querySelector('h3');
                            if (h3 && h3.textContent.trim() === p.name) {
                                var btn = card.querySelector('.oa-add-cart');
                                if (btn) btn.click();
                            }
                        });
                    });
                    recList.appendChild(b);
                });
            }

            new MutationObserver(function () {
                if (drawerEl.classList.contains('open')) renderRecs();
            }).observe(drawerEl, { attributes: true, attributeFilter: ['class'] });
        }

        /* ---------- Printable Invoice ---------- */
        if (cartFoot) {
            var printBtn = document.createElement('button');
            printBtn.type = 'button';
            printBtn.className = 'oa-cart-clear';
            printBtn.innerHTML = '<i class="fas fa-print"></i> طباعة الفاتورة';
            cartFoot.insertBefore(printBtn, cartFoot.querySelector('.oa-cart-clear'));

            printBtn.addEventListener('click', function () {
                var cart = [];
                try { cart = JSON.parse(localStorage.getItem('oa-cart')) || []; } catch (e) { }
                if (!cart.length) { oaToast('السلة فارغة.. أضف منتجات أولاً', 'circle-info'); return; }

                var inv = document.createElement('div');
                inv.id = 'oa-invoice';
                var rows = cart.map(function (it, i) {
                    return '<tr><td>' + (i + 1) + '</td><td>' + it.name + '</td><td>' + it.qty + '</td></tr>';
                }).join('');
                var total = cart.reduce(function (s, it) { return s + it.qty; }, 0);
                var code = null;
                try { code = localStorage.getItem('oa-discount'); } catch (e) { }

                inv.innerHTML =
                    '<div class="inv-head"><h1>تمرتك 🌴</h1><p>فاتورة طلب مبدئية — تمور فاخرة محشوة</p></div>' +
                    '<table><thead><tr><th>#</th><th>المنتج</th><th>الكمية</th></tr></thead><tbody>' + rows + '</tbody></table>' +
                    '<div class="inv-total">إجمالي المنتجات: ' + total + '</div>' +
                    (code ? '<div class="inv-total">🎟️ كود الخصم: ' + code + '</div>' : '') +
                    '<div class="inv-foot">📞 01558438468 — شكراً لثقتكم في تمرتك!</div>';

                document.body.appendChild(inv);
                window.print();
                setTimeout(function () { inv.remove(); }, 500);
            });
        }
    });
})();

/* =====================================================
   Power Pack v5 — Sound | Rename Editor | TTS | Extras
   ===================================================== */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {

        /* ---------- Sound Engine (WebAudio — no files needed) ---------- */
        var soundOn = true;
        try { soundOn = localStorage.getItem('oa-sound') !== 'off'; } catch (e) { }
        var actx = null;

        function tone(freq, start, dur, type, vol) {
            if (!actx) return;
            var o = actx.createOscillator();
            var g = actx.createGain();
            o.type = type || 'sine';
            o.frequency.value = freq;
            g.gain.setValueAtTime(0.0001, actx.currentTime + start);
            g.gain.exponentialRampToValueAtTime(vol || 0.08, actx.currentTime + start + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + start + dur);
            o.connect(g);
            g.connect(actx.destination);
            o.start(actx.currentTime + start);
            o.stop(actx.currentTime + start + dur + 0.05);
        }

        function ensureCtx() {
            if (!actx) {
                var AC = window.AudioContext || window.webkitAudioContext;
                if (AC) actx = new AC();
            }
            if (actx && actx.state === 'suspended') actx.resume();
        }

        window.oaSound = function (name) {
            if (!soundOn) return;
            ensureCtx();
            if (!actx) return;
            if (name === 'click') tone(620, 0, 0.08, 'sine', 0.05);
            else if (name === 'add') { tone(523, 0, 0.12); tone(784, 0.1, 0.16); }
            else if (name === 'fav') { tone(880, 0, 0.1); tone(1174, 0.09, 0.14); }
            else if (name === 'win') { tone(523, 0, 0.14); tone(659, 0.12, 0.14); tone(784, 0.24, 0.14); tone(1046, 0.36, 0.3); }
            else if (name === 'open') tone(440, 0, 0.1, 'triangle', 0.05);
        };

        document.addEventListener('click', function (e) {
            if (e.target.closest('.oa-add-cart')) window.oaSound('add');
            else if (e.target.closest('.oa-fav-btn')) window.oaSound('fav');
            else if (e.target.closest('#oa-cart-btn, #oa-chat-fab')) window.oaSound('open');
            else if (e.target.closest('.btn-primary')) window.oaSound('click');
        });

        // Sound toggle button (next to theme toggle)
        var sndBtn = document.createElement('button');
        sndBtn.type = 'button';
        sndBtn.className = 'oa-sound-toggle' + (soundOn ? '' : ' off');
        sndBtn.title = 'تشغيل / كتم الأصوات';
        sndBtn.setAttribute('aria-label', 'الأصوات');
        renderSndIcon();

        var themeBtn = document.querySelector('.oa-theme-toggle');
        var anchor = document.querySelector('.navbar .container') ||
            document.querySelector('.s-navbar .s-container');
        if (anchor) {
            if (themeBtn && themeBtn.parentNode === anchor) anchor.insertBefore(sndBtn, themeBtn);
            else anchor.appendChild(sndBtn);
        }

        sndBtn.addEventListener('click', function () {
            soundOn = !soundOn;
            try { localStorage.setItem('oa-sound', soundOn ? 'on' : 'off'); } catch (e) { }
            renderSndIcon();
            if (soundOn) window.oaSound('click');
            oaToast(soundOn ? 'تم تشغيل الأصوات 🔊' : 'تم كتم الأصوات 🔇', 'volume-high');
        });

        function renderSndIcon() {
            sndBtn.classList.toggle('off', !soundOn);
            sndBtn.innerHTML = '<i class="fas fa-volume-' + (soundOn ? 'high' : 'xmark') + '"></i>';
        }

        /* ---------- Live Clock & Date (visitor's local time) ---------- */
        // Hijri adjustment: local moon sighting may differ from calculated calendar.
        // Today = 11 Rabi' al-Awwal → offset -1 day from calculated date.
        var HIJRI_ADJUST_DAYS = -1;

        // Brand clock — fixed at top center, always visible
        var clock = document.createElement('div');
        clock.className = 'oa-brandclock';
        clock.title = 'توقيتك المحلي';
        clock.innerHTML =
            '<span class="bc-hm">--:--</span>' +
            '<span class="bc-s">--:--</span>';
        document.body.appendChild(clock);

        // Centered date frame below navbar
        var datebar = document.createElement('div');
        datebar.className = 'oa-datebar';
        datebar.innerHTML =
            '<div class="oa-datebar-frame">' +
            '<span class="oa-datebar-hijri">...</span>' +
            '<span class="oa-clock-sep" style="width:1px;height:16px;background:rgba(197,160,89,.4);display:inline-block"></span>' +
            '<span class="oa-datebar-greg">...</span>' +
            '</div>';

        var hero = document.querySelector('.hero .container');
        if (hero) hero.parentNode.insertBefore(datebar, hero);
        else {
            var nb = document.querySelector('.navbar') || document.querySelector('.s-navbar');
            if (nb && nb.parentNode) nb.parentNode.insertBefore(datebar, nb.nextSibling);
        }

        function arDigits(x) {
            return String(x).padStart(2, '0').replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
        }

        function tickClock() {
            var now = new Date();
            var h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
            var period = h < 12 ? 'ص' : 'م';
            var h12 = h % 12;
            if (h12 === 0) h12 = 12;
            var hmEl = clock.querySelector('.bc-hm');
            var sEl = clock.querySelector('.bc-s');
            if (hmEl) hmEl.textContent = arDigits(h12) + ':' + arDigits(m);
            if (sEl) sEl.textContent = ':' + arDigits(s) + ' ' + period;

            var greg = now.toLocaleDateString('ar-EG', {
                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
            });

            var hijri = '';
            try {
                var hDate = new Date(now.getTime() + HIJRI_ADJUST_DAYS * 86400000);
                hijri = hDate.toLocaleDateString('ar-SA-u-ca-islamic', {
                    day: 'numeric', month: 'long', year: 'numeric'
                });
            } catch (e) { }

            var hEl = datebar.querySelector('.oa-datebar-hijri');
            var gEl = datebar.querySelector('.oa-datebar-greg');
            if (hEl) hEl.textContent = hijri || '';
            if (gEl) gEl.textContent = greg;
            if (!hijri) {
                var sep = datebar.querySelector('.oa-clock-sep');
                if (sep) sep.style.display = 'none';
            }
        }
        tickClock();
        setInterval(tickClock, 1000);

        /* ---------- Gift Card cross-link in cart ---------- */
        var cartFoot = document.querySelector('#oa-cart-drawer .oa-cart-foot');
        if (cartFoot && !cartFoot.querySelector('.oa-cart-gift')) {
            var giftLink = document.createElement('a');
            giftLink.className = 'oa-cart-gift';
            giftLink.href = 'giftcard.html';
            giftLink.innerHTML = '<i class="fas fa-envelope-open-text"></i> صمّم بطاقة هدية مجاناً 💌';
            cartFoot.insertBefore(giftLink, cartFoot.querySelector('.btn-whatsapp-order'));
        }

        /* ---------- Text-to-Speech for Chatbot ---------- */
        var ttsOn = false;
        try { ttsOn = localStorage.getItem('oa-tts') === 'on'; } catch (e) { }

        var chipsRow = document.querySelector('.oa-chat-chips');
        if (chipsRow && 'speechSynthesis' in window) {
            var ttsChip = document.createElement('button');
            ttsChip.type = 'button';
            ttsChip.className = 'oa-chip';
            renderTtsChip();
            ttsChip.addEventListener('click', function () {
                ttsOn = !ttsOn;
                try { localStorage.setItem('oa-tts', ttsOn ? 'on' : 'off'); } catch (e) { }
                if (!ttsOn) speechSynthesis.cancel();
                renderTtsChip();
                oaToast(ttsOn ? 'سأقرأ ردودي بصوت مسموع 🗣️' : 'تم إيقاف النطق', 'comment-dots');
            });
            chipsRow.appendChild(ttsChip);
        }

        function renderTtsChip() {
            ttsChip.textContent = ttsOn ? '🔊 النطق: مفعّل' : '🔇 النطق: متوقف';
        }

        // Speak bot messages
        var msgsEl = document.querySelector('.oa-chat-msgs');
        if (msgsEl && 'speechSynthesis' in window) {
            new MutationObserver(function (muts) {
                muts.forEach(function (m) {
                    m.addedNodes.forEach(function (node) {
                        if (node.nodeType === 1 && node.classList.contains('oa-msg') &&
                            node.classList.contains('bot') && !node.classList.contains('typing') && ttsOn) {
                            var u = new SpeechSynthesisUtterance(node.textContent);
                            u.lang = 'ar-SA';
                            u.rate = 0.95;
                            speechSynthesis.speak(u);
                        }
                    });
                });
            }).observe(msgsEl, { childList: true });
        }

        /* ---------- Keyboard Shortcuts Panel (press ?) ---------- */
        var scOverlay = document.createElement('div');
        scOverlay.id = 'oa-shortcuts-overlay';
        scOverlay.innerHTML =
            '<div class="oa-shortcuts-panel">' +
            '<h3><i class="fas fa-keyboard"></i> اختصارات لوحة المفاتيح</h3>' +
            '<div class="oa-sc-row"><span>البحث في المنتجات</span><span class="oa-sc-key">/</span></div>' +
            '<div class="oa-sc-row"><span>لوحة الإحصائيات</span><span class="oa-sc-key">Ctrl+Shift+A</span></div>' +
            '<div class="oa-sc-row"><span>إغلاق أي نافذة</span><span class="oa-sc-key">Esc</span></div>' +
            '<div class="oa-sc-row"><span>هذه اللوحة</span><span class="oa-sc-key">?</span></div>' +
            '</div>';
        document.body.appendChild(scOverlay);

        document.addEventListener('keydown', function (e) {
            if (e.key === '?' && document.activeElement.tagName !== 'INPUT' &&
                document.activeElement.tagName !== 'TEXTAREA' &&
                !document.activeElement.isContentEditable) {
                e.preventDefault();
                scOverlay.classList.toggle('open');
            }
            if (e.key === 'Escape') scOverlay.classList.remove('open');
        });
        scOverlay.addEventListener('click', function (e) { if (e.target === scOverlay) scOverlay.classList.remove('open'); });

        /* ---------- Wheel win sound ---------- */
        var spinBtn = document.getElementById('oa-wheel-spin');
        if (spinBtn) {
            spinBtn.addEventListener('click', function () {
                setTimeout(function () { window.oaSound('win'); }, 4400);
            });
        }
    });
})();
