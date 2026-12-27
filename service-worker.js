const CACHE_NAME = "quiz-v2.2.0";
const CACHE_PREFIX = "quiz-";

const MATHJAX_PATH = "./libs/mathjax/";
const FONT_PATH = MATHJAX_PATH + "mathjax-newcm-font/";

// ==============================
// MATHJAX 4.1.3
// Βασικά αρχεία βιβλιοθήκης
// ==============================

const MATHJAX_CORE = [
    "core.js",
    "loader.js",
    "startup.js",
    "input/asciimath.js",
    "input/mml.js",
    "input/mml/entities.js",
    "input/mml/extensions/mml3.js",
    "input/tex-base.js",
    "input/tex.js",
    "output/chtml.js",
    "output/svg.js",
    "mml-chtml-nofont.js",
    "mml-chtml.js",
    "mml-svg-nofont.js",
    "mml-svg.js",
    "tex-chtml-nofont.js",
    "tex-chtml.js",
    "tex-mml-chtml-nofont.js",
    "tex-mml-chtml.js",
    "tex-mml-svg-nofont.js",
    "tex-mml-svg.js",
    "tex-svg-nofont.js",
    "tex-svg.js"
].map(file => MATHJAX_PATH + file);

// ==============================
// Επεκτάσεις TeX
// ==============================

const TEX_EXTENSIONS = [
    "action",
    "ams",
    "amscd",
    "autoload",
    "bbm",
    "bboldx",
    "bbox",
    "begingroup",
    "boldsymbol",
    "braket",
    "bussproofs",
    "cancel",
    "cases",
    "centernot",
    "color",
    "colortbl",
    "colorv2",
    "configmacros",
    "dsfont",
    "empheq",
    "enclose",
    "extpfeil",
    "fontsizev3",
    "gensymb",
    "html",
    "mathtools",
    "mhchem",
    "newcommand",
    "noerrors",
    "noundefined",
    "physics",
    "require",
    "setoptions",
    "tagformat",
    "texhtml",
    "textcomp",
    "textmacros",
    "unicode",
    "units",
    "upgreek",
    "verb"
].map(name =>
    MATHJAX_PATH + "input/tex/extensions/" + name + ".js"
);

// ==============================
// Δυναμικοί πόροι γραμματοσειρών
// ==============================

const FONT_DYNAMIC = [
    "PUA",
    "accents-b-i",
    "accents",
    "arabic",
    "arrows",
    "braille-d",
    "braille",
    "calligraphic",
    "cherokee",
    "cyrillic-ss",
    "cyrillic",
    "devanagari",
    "double-struck",
    "fraktur",
    "greek-ss",
    "greek",
    "hebrew",
    "latin-b",
    "latin-bi",
    "latin-i",
    "latin",
    "marrows",
    "math",
    "monospace-ex",
    "monospace-l",
    "monospace",
    "mshapes",
    "phonetics-ss",
    "phonetics",
    "sans-serif-b",
    "sans-serif-bi",
    "sans-serif-ex",
    "sans-serif-i",
    "sans-serif-r",
    "sans-serif",
    "script",
    "shapes",
    "symbols-b-i",
    "symbols",
    "variants"
].map(name =>
    FONT_PATH + "chtml/dynamic/" + name + ".js"
);

// ==============================
// Γραμματοσειρές WOFF2
// ==============================

const FONT_WOFF2 = [
    "ab", "abi", "ai", "ar", "arl",
    "b-a", "b", "bi", "br", "brd", "brk",
    "c", "cb", "ch", "chb", "chbi", "chi",
    "cy", "cyb", "cybi", "cyi",
    "cyss", "cyssb", "cyssbi", "cyssi",
    "ds", "dv", "em", "f", "fb",
    "gk", "gkb", "gkbi", "gki",
    "gkss", "gkssb", "gkssbi", "gkssi",
    "he", "heb", "hebi", "hei",
    "i", "lb", "li", "lib", "lo", "lr", "lt",
    "m", "mar", "mi", "ml", "mm",
    "msh", "mx", "n", "ob", "os",
    "ph", "phb", "phbi", "phi",
    "phss", "phssb", "phssbi", "phssi",
    "pu", "pub", "pubi", "pui",
    "rb", "s", "s3", "s4", "s5", "s6", "s7",
    "sb", "sh", "shb", "shbi", "shi", "so",
    "ss", "ssb", "ssbi", "ssbix", "ssbx",
    "ssi", "ssix", "sslb", "ssli",
    "sslib", "sslr", "ssx",
    "sy", "syb", "sybi", "syi",
    "u-a", "u", "v", "vx", "zero"
].map(name =>
    FONT_PATH + "chtml/woff2/mjx-ncm-" +
    name + ".woff2"
);

// ==============================
// Συνολικοί πόροι MathJax
// ==============================

const MATHJAX_ASSETS = [
    ...MATHJAX_CORE,
    ...TEX_EXTENSIONS,
    FONT_PATH + "chtml.js",
    FONT_PATH + "svg.js",
    FONT_PATH + "svg/dynamic/PUA.js",
    FONT_PATH + "svg/dynamic/accents-b-i.js",
    FONT_PATH + "svg/dynamic/accents.js",
    FONT_PATH + "svg/dynamic/arabic.js",
    FONT_PATH + "svg/dynamic/arrows.js",
    FONT_PATH + "svg/dynamic/braille-d.js",
    FONT_PATH + "svg/dynamic/braille.js",
    FONT_PATH + "svg/dynamic/calligraphic.js",
    FONT_PATH + "svg/dynamic/cherokee.js",
    FONT_PATH + "svg/dynamic/cyrillic-ss.js",
    FONT_PATH + "svg/dynamic/cyrillic.js",
    FONT_PATH + "svg/dynamic/devanagari.js",
    FONT_PATH + "svg/dynamic/double-struck.js",
    FONT_PATH + "svg/dynamic/fraktur.js",
    FONT_PATH + "svg/dynamic/greek-ss.js",
    FONT_PATH + "svg/dynamic/greek.js",
    FONT_PATH + "svg/dynamic/hebrew.js",
    FONT_PATH + "svg/dynamic/latin-b.js",
    FONT_PATH + "svg/dynamic/latin-bi.js",
    FONT_PATH + "svg/dynamic/latin-i.js",
    FONT_PATH + "svg/dynamic/latin.js",
    FONT_PATH + "svg/dynamic/marrows.js",
    FONT_PATH + "svg/dynamic/math.js",
    FONT_PATH + "svg/dynamic/monospace-ex.js",
    FONT_PATH + "svg/dynamic/monospace-l.js",
    FONT_PATH + "svg/dynamic/monospace.js",
    FONT_PATH + "svg/dynamic/mshapes.js",
    FONT_PATH + "svg/dynamic/phonetics-ss.js",
    FONT_PATH + "svg/dynamic/phonetics.js",
    FONT_PATH + "svg/dynamic/sans-serif-b.js",
    FONT_PATH + "svg/dynamic/sans-serif-bi.js",
    FONT_PATH + "svg/dynamic/sans-serif-ex.js",
    FONT_PATH + "svg/dynamic/sans-serif-i.js",
    FONT_PATH + "svg/dynamic/sans-serif-r.js",
    FONT_PATH + "svg/dynamic/sans-serif.js",
    FONT_PATH + "svg/dynamic/script.js",
    FONT_PATH + "svg/dynamic/shapes.js",
    FONT_PATH + "svg/dynamic/symbols-b-i.js",
    FONT_PATH + "svg/dynamic/symbols.js",
    FONT_PATH + "svg/dynamic/variants.js",
    ...FONT_DYNAMIC,
    ...FONT_WOFF2
];

// ==============================
// Αρχεία εφαρμογής
// ==============================


const ASSETS = [
    "./",
    "./index.html",
    "./css/style.css",
    "./css/convert.css",
    "./data/QuizLearn_Bank.json",
    "./js/storage.js",
    "./js/ui.js",
    "./js/quiz.js",
    "./js/app.js",
    "./js/banks.js",
    "./js/qti.js",
    "./js/images.js",
    "./js/convert.js",
    "./DOCX_to_questions_HTML/docx-to-questions.html",
    "./manifest.json",
    "./icons/favicon.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/logo.webp",
    "./libs/mammoth/mammoth.browser.min.js",
    ...MATHJAX_ASSETS
];

// ==============================
// INSTALL
// Αποθήκευση βασικών αρχείων
// και τοπικών βιβλιοθηκών
// ==============================

self.addEventListener("install", (event) => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(ASSETS);
            })
            .then(() => self.skipWaiting())
    );

});

// ==============================
// ACTIVATE
// Διαγραφή μόνο παλιών quiz-* caches
// ==============================

self.addEventListener("activate", (event) => {

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((cacheName) =>
                            cacheName.startsWith(CACHE_PREFIX) &&
                            cacheName !== CACHE_NAME
                        )
                        .map((cacheName) =>
                            caches.delete(cacheName)
                        )
                );
            })
            .then(() => self.clients.claim())
    );

});

// ==============================
// FETCH
// Cache First
// ==============================

self.addEventListener("fetch", (event) => {

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {

                if (cachedResponse) {
                    return cachedResponse;
                }

                return fetch(event.request);

            })
    );

});
