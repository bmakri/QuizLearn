/* QuizLearn: embedded raster question images */
const QuizImages = (() => {
    const maxLength = 4 * 1024 * 1024;
    function valid(value) {
        if (typeof value !== 'string' || value.length > maxLength) return false;
        const m = /^data:image\/(png|jpeg|gif|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
        if (!m || m[2].length % 4) return false;
        try {
            const h = atob(m[2].slice(0, 24));
            return m[1] === 'png' ? h.startsWith('\x89PNG\r\n\x1a\n') :
                m[1] === 'jpeg' ? h.startsWith('\xff\xd8\xff') :
                m[1] === 'gif' ? /^GIF8[79]a/.test(h) :
                h.startsWith('RIFF') && h.slice(8,12) === 'WEBP';
        } catch { return false; }
    }
    function append(container, q) {
        if (!valid(q.image)) return;
        const img = document.createElement('img');
        img.className = 'question-image';
        img.alt = typeof q.imageAlt === 'string' && q.imageAlt.trim() ? q.imageAlt : 'Εικόνα της ερώτησης — δεν παρέχεται περιγραφή.';
        img.src = q.image;
        img.addEventListener('error', () => {
            const message = document.createElement('p');
            message.textContent = 'Η εικόνα δεν ήταν δυνατό να εμφανιστεί. ' + img.alt;
            img.replaceWith(message);
        }, {once:true});
        container.appendChild(img);
    }
    return {valid, append};
})();
