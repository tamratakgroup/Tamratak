/**
 * ============================================================
 * قاعدة بيانات شهادات العملاء - "قالوا عن تمرتك"
 * ============================================================
 * هذا الملف هو قاعدة البيانات الرئيسية للشهادات.
 *
 * 📌 آلية العمل:
 *   - الشهادات تُخزَّن دائماً في هذه المصفوفة (testimonials)
 *   - لوحة التحكم (admin.html) تقرأ وتعدّل هذه البيانات
 *   - التعديلات تُحفظ في localStorage مؤقتاً
 *   - يمكن تصدير البيانات من لوحة التحكم لتحديث هذا الملف نهائياً
 *
 * ✏️ لإضافة شهادة يدوياً: أضف كائناً في مصفوفة testimonials
 * 🗑️ لحذف شهادة يدوياً: احذف الكائن المقابل
 * ⚙️ لإدارة الشهادات بسهولة: افتح admin.html
 * ============================================================
 */

const TestimonialsDB = {

    /**
     * ─────────────────────────────────────────
     *  مصفوفة الشهادات الرئيسية (قاعدة البيانات)
     *  كل شهادة: { id, name, role, text, stars, date }
     * ─────────────────────────────────────────
     */
    testimonials: [
        /* أضف شهاداتك هنا أو استخدم admin.html لإدارتها */
    ],

    /**
     * اسم المفتاح في localStorage
     */
    STORAGE_KEY: 'omar_testimonials_db',

    /**
     * ─────────────────────────────────────────
     * الحصول على جميع الشهادات
     * - يقرأ من localStorage إذا وُجدت بيانات محفوظة
     * - يرجع إلى مصفوفة testimonials الافتراضية إذا كانت فارغة
     * ─────────────────────────────────────────
     */
    getAll() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) { /* ignore corrupt data */ }
        }
        // إذا لم تكن هناك بيانات محفوظة، احفظ الافتراضية وأرجعها
        if (this.testimonials.length > 0) {
            this.save(this.testimonials);
        }
        return [...this.testimonials];
    },

    /**
     * حفظ الشهادات في localStorage
     */
    save(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    },

    /**
     * إضافة شهادة جديدة
     */
    add(testimonial) {
        const all = this.getAll();
        const newId = all.length > 0 ? Math.max(...all.map(t => t.id)) + 1 : 1;
        const newItem = {
            id: newId,
            name: String(testimonial.name).trim(),
            role: String(testimonial.role || 'عميل مميز').trim(),
            text: String(testimonial.text).trim(),
            stars: Math.min(5, Math.max(1, parseInt(testimonial.stars) || 5)),
            date: new Date().toISOString().split('T')[0]
        };
        all.push(newItem);
        this.save(all);
        return newItem;
    },

    /**
     * تعديل شهادة موجودة
     */
    update(id, updatedData) {
        const all = this.getAll();
        const index = all.findIndex(t => t.id === id);
        if (index !== -1) {
            all[index] = {
                ...all[index],
                name: String(updatedData.name || all[index].name).trim(),
                role: String(updatedData.role || all[index].role).trim(),
                text: String(updatedData.text || all[index].text).trim(),
                stars: Math.min(5, Math.max(1, parseInt(updatedData.stars) || all[index].stars)),
            };
            this.save(all);
            return true;
        }
        return false;
    },

    /**
     * حذف شهادة
     */
    delete(id) {
        const filtered = this.getAll().filter(t => t.id !== id);
        this.save(filtered);
        return filtered;
    },

    /**
     * إعادة تهيئة قاعدة البيانات
     * - يحذف بيانات localStorage ويرجع إلى ملف الـ JS
     */
    reset() {
        localStorage.removeItem(this.STORAGE_KEY);
        return [...this.testimonials];
    },

    /**
     * ─────────────────────────────────────────
     *  تصدير البيانات الحالية كملف JS
     *  (نسخة testimonials-db.js محدَّثة تلقائياً)
     *  يُستخدم من لوحة التحكم لحفظ التعديلات نهائياً
     * ─────────────────────────────────────────
     */
    exportAsJsFile() {
        const all = this.getAll();
        const json = JSON.stringify(all, null, 8)
            .replace(/^/gm, '        ')      // indent each line
            .trim();

        const fileContent = `/**
 * ============================================================
 * قاعدة بيانات شهادات العملاء - "قالوا عن تمرتك"
 * ============================================================
 * هذا الملف هو قاعدة البيانات الرئيسية للشهادات.
 *
 * 📌 آلية العمل:
 *   - الشهادات تُخزَّن دائماً في هذه المصفوفة (testimonials)
 *   - لوحة التحكم (admin.html) تقرأ وتعدّل هذه البيانات
 *   - التعديلات تُحفظ في localStorage مؤقتاً
 *   - يمكن تصدير البيانات من لوحة التحكم لتحديث هذا الملف نهائياً
 *
 * ✏️ لإضافة شهادة يدوياً: أضف كائناً في مصفوفة testimonials
 * 🗑️ لحذف شهادة يدوياً: احذف الكائن المقابل
 * ⚙️ لإدارة الشهادات بسهولة: افتح admin.html
 * ============================================================
 * آخر تصدير: ${new Date().toLocaleString('ar-EG')}
 * إجمالي الشهادات: ${all.length}
 * ============================================================
 */

const TestimonialsDB = {

    testimonials: ${json.replace(/^/gm, '    ').trim()},

    STORAGE_KEY: 'omar_testimonials_db',

    getAll() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) { }
        }
        if (this.testimonials.length > 0) {
            this.save(this.testimonials);
        }
        return [...this.testimonials];
    },

    save(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    },

    add(testimonial) {
        const all = this.getAll();
        const newId = all.length > 0 ? Math.max(...all.map(t => t.id)) + 1 : 1;
        const newItem = {
            id: newId,
            name: String(testimonial.name).trim(),
            role: String(testimonial.role || 'عميل مميز').trim(),
            text: String(testimonial.text).trim(),
            stars: Math.min(5, Math.max(1, parseInt(testimonial.stars) || 5)),
            date: new Date().toISOString().split('T')[0]
        };
        all.push(newItem);
        this.save(all);
        return newItem;
    },

    update(id, updatedData) {
        const all = this.getAll();
        const index = all.findIndex(t => t.id === id);
        if (index !== -1) {
            all[index] = {
                ...all[index],
                name: String(updatedData.name || all[index].name).trim(),
                role: String(updatedData.role || all[index].role).trim(),
                text: String(updatedData.text || all[index].text).trim(),
                stars: Math.min(5, Math.max(1, parseInt(updatedData.stars) || all[index].stars)),
            };
            this.save(all);
            return true;
        }
        return false;
    },

    delete(id) {
        const filtered = this.getAll().filter(t => t.id !== id);
        this.save(filtered);
        return filtered;
    },

    reset() {
        localStorage.removeItem(this.STORAGE_KEY);
        return [...this.testimonials];
    },

    exportAsJsFile() {
        /* same function - preserved in export */
        window.TestimonialsDB.__exportHelper();
    },

    __exportHelper() {
        const all = this.getAll();
        const blob = new Blob([document.querySelector('script[src="testimonials-db.js"]') ? '' : ''], {type:'text/javascript'});
        console.log('Export: use the admin panel export button');
    },

    renderCard(testimonial) {
        const stars = '⭐'.repeat(testimonial.stars || 5);
        return \`
        <div class="testimonial-card" data-id="\${testimonial.id}">
            <i class="fas fa-quote-right quote-icon"></i>
            <div class="testimonial-stars">\${stars}</div>
            <p>"\${testimonial.text}"</p>
            <h4>\${testimonial.name}</h4>
            <span class="role">\${testimonial.role}</span>
        </div>
        \`;
    }
};

window.TestimonialsDB = TestimonialsDB;
`;

        const blob = new Blob([fileContent], { type: 'text/javascript;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'testimonials-db.js';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    },

    /**
     * ─────────────────────────────────────────
     * إنشاء HTML لكرت شهادة
     * ─────────────────────────────────────────
     */
    renderCard(testimonial) {
        const stars = '⭐'.repeat(testimonial.stars || 5);
        return `
        <div class="testimonial-card" data-id="${testimonial.id}">
            <i class="fas fa-quote-right quote-icon"></i>
            <div class="testimonial-stars">${stars}</div>
            <p>"${testimonial.text}"</p>
            <h4>${testimonial.name}</h4>
            <span class="role">${testimonial.role}</span>
        </div>
        `;
    }
};

// جعل الكائن متاحاً عالمياً
window.TestimonialsDB = TestimonialsDB;
