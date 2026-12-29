/**
 * The Smoke Farm BCN — Modalità Stand-by Natalizia (Temporanea)
 *
 * Non modifica né cancella alcun dato o pagina del sito.
 * Per riattivare il sito esattamente com'era:
 * impostare HOLIDAY_STANDBY_ACTIVE = false (oppure rimuovere lo <script> da index.html e pages/catalogo.html).
 */
(function () {
    const HOLIDAY_STANDBY_ACTIVE = true;
    const HOLIDAY_ALLOW_MENU_VIEW = true;

    if (!HOLIDAY_STANDBY_ACTIVE) return;
    window.TSF_HOLIDAY_STANDBY = true;

    const currentScript = document.currentScript;
    const baseAttr = currentScript && currentScript.getAttribute("data-base");
    const isInPagesDir = /\/pages(\/|$)/i.test(window.location.pathname);
    const BASE_PATH = baseAttr ? baseAttr.replace(/\/+$/, "") : (isInPagesDir ? ".." : ".");
    const LOGO_URL = `${BASE_PATH}/assets/logo-christmas.jpg`;
    const MENU_URL = `${BASE_PATH}/pages/catalogo.html`;
    const isCatalogPage = /\/catalogo(\.html)?(\?|#|$)/i.test(window.location.pathname);

    if (HOLIDAY_ALLOW_MENU_VIEW && isCatalogPage) {
        window.TSF_HOLIDAY_VIEW_ONLY_MENU = true;
        return;
    }

    const COPY = {
        it: {
            title: "BUONE FESTE",
            message: "The Smoke Farm BCN<br>vi augura Buone Feste.",
            backSoon: "Back soon.",
            menuCta: "VEDI IL MENU",
            menuSub: "Solo visualizzazione · Ordini sospesi per le feste",
            legal: "The Smoke Farm BCN · Private Selection · 18+ Only"
        },
        es: {
            title: "FELICES FIESTAS",
            message: "The Smoke Farm BCN<br>os desea Felices Fiestas.",
            backSoon: "Back soon.",
            menuCta: "VER EL MENÚ",
            menuSub: "Solo visualización · Pedidos pausados por fiestas",
            legal: "The Smoke Farm BCN · Selección Privada · Solo +18"
        },
        en: {
            title: "HAPPY HOLIDAYS",
            message: "The Smoke Farm BCN<br>wishes you Happy Holidays.",
            backSoon: "Back soon.",
            menuCta: "VIEW MENU",
            menuSub: "View-only catalog · Orders paused for the holidays",
            legal: "The Smoke Farm BCN · Private Selection · 18+ Only"
        }
    };

    // Assicura che il font del logo (Bangers) sia caricato subito
    if (!document.querySelector('link[href*="family=Bangers"]')) {
        const pre1 = document.createElement("link");
        pre1.rel = "preconnect";
        pre1.href = "https://fonts.googleapis.com";
        document.head.appendChild(pre1);

        const pre2 = document.createElement("link");
        pre2.rel = "preconnect";
        pre2.href = "https://fonts.gstatic.com";
        pre2.crossOrigin = "anonymous";
        document.head.appendChild(pre2);

        const fontLink = document.createElement("link");
        fontLink.rel = "stylesheet";
        fontLink.href = "https://fonts.googleapis.com/css2?family=Bangers&display=swap";
        document.head.appendChild(fontLink);
    }

    // CSS critico iniettato istantaneamente (zero flash del sito sottostante)
    const style = document.createElement("style");
    style.id = "tsf-holiday-standby-style";
    style.textContent = `
        html, body {
            overflow: hidden !important;
            background-color: #000000 !important;
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
        }
        body > *:not(#tsf-holiday-standby):not(#intro-overlay) {
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
        }
        #tsf-holiday-standby {
            position: fixed;
            inset: 0;
            width: 100vw;
            width: 100dvw;
            height: 100vh;
            height: 100dvh;
            z-index: 99990;
            background-color: #000000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            user-select: none;
            -webkit-user-select: none;
            font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif;
        }
        #tsf-standby-canvas {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
            pointer-events: none;
            z-index: 1;
        }
        .tsf-standby-topbar {
            position: absolute;
            top: calc(1rem + env(safe-area-inset-top));
            right: 1.25rem;
            z-index: 3;
        }
        .tsf-standby-lang {
            display: inline-flex;
            align-items: center;
            background: rgba(18, 17, 22, 0.72);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 999px;
            padding: 3px 8px;
            gap: 4px;
        }
        .tsf-standby-lang-btn {
            background: transparent;
            border: none;
            color: #8a8f9e;
            font-family: "Roboto Mono", ui-monospace, SFMono-Regular, monospace;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            cursor: pointer;
            padding: 3px 8px;
            border-radius: 999px;
            transition: all 0.2s ease;
        }
        .tsf-standby-lang-btn.active {
            background: #e0b46b;
            color: #000000;
        }
        .tsf-standby-lang-sep {
            color: rgba(255, 255, 255, 0.18);
            font-size: 0.7rem;
        }
        .tsf-standby-content {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 620px;
            padding: 2rem 1.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.9rem;
        }
        .tsf-standby-badge-wrap {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 0.65rem;
        }
        .tsf-standby-star {
            position: absolute;
            top: -32px;
            left: 50%;
            transform: translateX(-50%);
            width: 34px;
            height: 34px;
            filter: drop-shadow(0 0 14px rgba(255, 226, 138, 0.9));
            animation: tsfStarPulse 2.6s ease-in-out infinite;
            z-index: 4;
        }
        .tsf-standby-halo {
            position: absolute;
            width: 240px;
            height: 240px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(224, 180, 107, 0.42) 0%, rgba(224, 180, 107, 0.12) 48%, rgba(0, 0, 0, 0) 72%);
            animation: tsfHaloPulse 3.6s ease-in-out infinite;
            pointer-events: none;
        }
        .tsf-standby-logo {
            position: relative;
            z-index: 2;
            width: 176px;
            height: 176px;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid #e0b46b;
            box-shadow: 0 0 28px rgba(224, 180, 107, 0.55), 0 0 60px rgba(180, 42, 54, 0.2);
            background-color: #000000;
        }
        .tsf-logo-wrap {
            position: relative;
            display: inline-block;
            font-family: "Bangers", Impact, "Arial Black", sans-serif;
            font-weight: 400;
            letter-spacing: 0.055em;
            line-height: 1.08;
            white-space: nowrap;
        }
        .tsf-logo-stroke {
            position: absolute;
            inset: 0;
            z-index: 1;
            color: #080808;
            -webkit-text-stroke: 0.14em #080808;
            text-shadow: 0 0.05em 0 #080808;
            filter: drop-shadow(0 0 1.2px #8b6738) drop-shadow(0 0 10px rgba(224, 180, 107, 0.5));
            paint-order: stroke fill;
            pointer-events: none;
            user-select: none;
        }
        .tsf-logo-wrap.smoke .tsf-logo-stroke {
            filter: drop-shadow(0 0 1.1px #6c5d48) drop-shadow(0 0 8px rgba(240, 224, 190, 0.28));
        }
        .tsf-logo-fill {
            position: relative;
            z-index: 2;
            display: inline-block;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .tsf-logo-wrap.gold .tsf-logo-fill {
            background-image: linear-gradient(180deg, #fff8dc 0%, #f3cf7c 28%, #c99238 55%, #f8dfa0 82%, #d4a14c 100%);
        }
        .tsf-logo-wrap.smoke .tsf-logo-fill {
            background-image: linear-gradient(180deg, #ffffff 0%, #f0f0f0 35%, #cdcdcd 65%, #f5f5f5 100%);
        }
        .tsf-standby-title {
            font-family: "Bangers", Impact, "Arial Black", sans-serif;
            font-size: clamp(2.65rem, 11vw, 4.4rem);
            line-height: 1.04;
            margin: 0.2rem 0 0;
        }
        .tsf-standby-divider {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: min(320px, 78vw);
            margin: 0.1rem 0 0.25rem;
        }
        .tsf-standby-divider-line {
            flex: 1;
            height: 1.8px;
            background: linear-gradient(90deg, rgba(224, 180, 107, 0) 0%, rgba(224, 180, 107, 0.9) 100%);
            box-shadow: 0 0 10px rgba(224, 180, 107, 0.6);
        }
        .tsf-standby-divider-line.right {
            background: linear-gradient(90deg, rgba(224, 180, 107, 0.9) 0%, rgba(224, 180, 107, 0) 100%);
        }
        .tsf-standby-divider-star {
            width: 12px;
            height: 12px;
            flex-shrink: 0;
            filter: drop-shadow(0 0 8px rgba(255, 226, 138, 0.9));
        }
        .tsf-standby-message {
            font-family: "Bangers", Impact, "Arial Black", sans-serif;
            font-size: clamp(1.55rem, 6vw, 2.25rem);
            line-height: 1.18;
            max-width: 540px;
            margin: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.15rem;
        }
        .tsf-standby-backsoon {
            font-family: "Bangers", Impact, "Arial Black", sans-serif;
            font-size: clamp(2.0rem, 7.8vw, 2.85rem);
            line-height: 1.08;
            margin: 0.3rem 0 0;
        }
        .tsf-standby-menu-wrap {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.55rem;
            margin-top: 0.75rem;
        }
        .tsf-standby-menu-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.65rem;
            padding: 0.78rem 1.75rem;
            border-radius: 999px;
            border: 1.5px solid #e0b46b;
            background: linear-gradient(135deg, rgba(224, 180, 107, 0.22) 0%, rgba(20, 17, 14, 0.92) 100%);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            box-shadow: 0 0 24px rgba(224, 180, 107, 0.32), inset 0 1px 0 rgba(255, 244, 210, 0.22);
            text-decoration: none;
            cursor: pointer;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .tsf-standby-menu-btn:hover,
        .tsf-standby-menu-btn:active {
            transform: translateY(-2px);
            background: linear-gradient(135deg, rgba(224, 180, 107, 0.34) 0%, rgba(30, 24, 16, 0.96) 100%);
            box-shadow: 0 0 34px rgba(224, 180, 107, 0.55), inset 0 1px 0 rgba(255, 244, 210, 0.32);
        }
        .tsf-standby-menu-btn svg {
            color: #f3cf7c;
            stroke: #f3cf7c;
            filter: drop-shadow(0 0 6px rgba(224, 180, 107, 0.5));
            flex-shrink: 0;
        }
        .tsf-standby-menu-label {
            font-size: clamp(1.3rem, 5.2vw, 1.65rem);
            line-height: 1;
        }
        .tsf-standby-menu-sub {
            font-family: "DM Sans", system-ui, -apple-system, sans-serif;
            font-size: 0.74rem;
            letter-spacing: 0.35px;
            color: rgba(240, 203, 133, 0.72);
            margin: 0;
        }
        .tsf-standby-footer {
            position: absolute;
            bottom: calc(1.1rem + env(safe-area-inset-bottom));
            left: 0;
            right: 0;
            z-index: 3;
            text-align: center;
            font-family: "DM Sans", system-ui, -apple-system, sans-serif;
            font-size: 0.72rem;
            letter-spacing: 0.4px;
            color: rgba(255, 255, 255, 0.35);
            padding: 0 1rem;
        }
        @keyframes tsfHaloPulse {
            0%, 100% { transform: scale(1); opacity: 0.92; }
            50% { transform: scale(1.09); opacity: 1; }
        }
        @keyframes tsfStarPulse {
            0%, 100% { transform: translateX(-50%) scale(0.94); opacity: 0.9; }
            50% { transform: translateX(-50%) scale(1.1); opacity: 1; }
        }
        @media (max-height: 700px) {
            .tsf-standby-content {
                gap: 0.6rem;
                padding: 1.5rem 1.25rem;
            }
            .tsf-standby-logo {
                width: 146px;
                height: 146px;
            }
            .tsf-standby-halo {
                width: 205px;
                height: 205px;
            }
            .tsf-standby-badge-wrap {
                margin-bottom: 0.35rem;
            }
        }
        @media (min-width: 768px) {
            .tsf-standby-logo {
                width: 196px;
                height: 196px;
            }
            .tsf-standby-halo {
                width: 280px;
                height: 280px;
            }
            .tsf-standby-star {
                top: -36px;
                width: 38px;
                height: 38px;
            }
        }
    `;
    document.head.appendChild(style);

    function mountStandby() {
        if (document.getElementById("tsf-holiday-standby")) return;

        let currentLang = "it";
        try {
            const saved = localStorage.getItem("tsf_lang") || localStorage.getItem("tsfbcn_lang");
            if (saved && COPY[saved]) currentLang = saved;
        } catch (e) {}

        const starSvg = `<svg viewBox="0 0 24 24" fill="#fff1c2" aria-hidden="true"><path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"/></svg>`;
        const menuIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><line x1="9" y1="7" x2="15" y2="7"></line><line x1="9" y1="11" x2="14" y2="11"></line></svg>`;
        const menuActionHTML = HOLIDAY_ALLOW_MENU_VIEW ? `
            <div class="tsf-standby-menu-wrap">
                <a href="${MENU_URL}" class="tsf-standby-menu-btn" id="tsf-standby-menu-btn">
                    ${menuIconSvg}
                    <span class="tsf-standby-menu-label" id="tsf-standby-menu-label"></span>
                </a>
                <p class="tsf-standby-menu-sub" id="tsf-standby-menu-sub"></p>
            </div>
        ` : "";

        const overlay = document.createElement("div");
        overlay.id = "tsf-holiday-standby";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "The Smoke Farm BCN — Buone Feste");
        overlay.innerHTML = `
            <canvas id="tsf-standby-canvas" aria-hidden="true"></canvas>

            <div class="tsf-standby-topbar">
                <div class="tsf-standby-lang" role="group" aria-label="Language Selector">
                    <button type="button" class="tsf-standby-lang-btn" data-lang="it">IT</button>
                    <span class="tsf-standby-lang-sep">|</span>
                    <button type="button" class="tsf-standby-lang-btn" data-lang="es">ES</button>
                    <span class="tsf-standby-lang-sep">|</span>
                    <button type="button" class="tsf-standby-lang-btn" data-lang="en">EN</button>
                </div>
            </div>

            <div class="tsf-standby-content">
                <div class="tsf-standby-badge-wrap">
                    <div class="tsf-standby-halo"></div>
                    <div class="tsf-standby-star">${starSvg}</div>
                    <img src="${LOGO_URL}" alt="The Smoke Farm BCN" class="tsf-standby-logo" width="210" height="210" loading="eager" decoding="async">
                </div>

                <h1 class="tsf-standby-title" id="tsf-standby-title"></h1>

                <div class="tsf-standby-divider" aria-hidden="true">
                    <span class="tsf-standby-divider-line"></span>
                    <span class="tsf-standby-divider-star">${starSvg}</span>
                    <span class="tsf-standby-divider-line right"></span>
                </div>

                <p class="tsf-standby-message" id="tsf-standby-message"></p>
                <p class="tsf-standby-backsoon" id="tsf-standby-backsoon"></p>
                ${menuActionHTML}
            </div>

            <footer class="tsf-standby-footer" id="tsf-standby-footer"></footer>
        `;

        document.body.appendChild(overlay);

        function createLogoSpan(text, variant) {
            const wrap = document.createElement("span");
            wrap.className = `tsf-logo-wrap ${variant}`;
            const stroke = document.createElement("span");
            stroke.className = "tsf-logo-stroke";
            stroke.setAttribute("aria-hidden", "true");
            stroke.textContent = text;
            const fill = document.createElement("span");
            fill.className = "tsf-logo-fill";
            fill.textContent = text;
            wrap.appendChild(stroke);
            wrap.appendChild(fill);
            return wrap;
        }

        function setLogoText(el, text, variant) {
            el.innerHTML = "";
            el.appendChild(createLogoSpan(text, variant));
        }

        function setLogoLines(el, htmlLines, variant) {
            el.innerHTML = "";
            htmlLines.split("<br>").forEach((line) => {
                el.appendChild(createLogoSpan(line, variant));
            });
        }

        function applyLang(lang) {
            const dict = COPY[lang] || COPY.it;
            setLogoText(document.getElementById("tsf-standby-title"), dict.title, "gold");
            setLogoLines(document.getElementById("tsf-standby-message"), dict.message, "smoke");
            setLogoText(document.getElementById("tsf-standby-backsoon"), dict.backSoon, "gold");
            const menuLabel = document.getElementById("tsf-standby-menu-label");
            const menuSub = document.getElementById("tsf-standby-menu-sub");
            if (menuLabel) setLogoText(menuLabel, dict.menuCta, "gold");
            if (menuSub) menuSub.textContent = dict.menuSub;
            document.getElementById("tsf-standby-footer").textContent = dict.legal;

            overlay.querySelectorAll(".tsf-standby-lang-btn").forEach((btn) => {
                btn.classList.toggle("active", btn.dataset.lang === lang);
            });
            try {
                localStorage.setItem("tsf_lang", lang);
                localStorage.setItem("tsfbcn_lang", lang);
            } catch (e) {}
        }

        overlay.querySelectorAll(".tsf-standby-lang-btn").forEach((btn) => {
            btn.addEventListener("click", () => applyLang(btn.dataset.lang));
        });

        applyLang(currentLang);

        // --- Animazione Canvas 60fps: neve cristallina, polvere d'oro e bokeh caldo ---
        const canvas = document.getElementById("tsf-standby-canvas");
        if (!canvas || !canvas.getContext) return;
        const ctx = canvas.getContext("2d");

        let W = window.innerWidth || 390;
        let H = window.innerHeight || 844;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resize() {
            W = window.innerWidth || 390;
            H = window.innerHeight || 844;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener("resize", resize);

        const particleCount = W < 600 ? 68 : 105;
        const particles = [];
        for (let i = 0; i < particleCount; i++) {
            const isGold = i % 3 === 0;
            const isFlake = !isGold && i % 5 === 0;
            particles.push({
                x: Math.random(),
                y: Math.random(),
                r: isGold ? (1.2 + Math.random() * 2.1) : (isFlake ? (4 + Math.random() * 4.5) : (1.1 + Math.random() * 2.7)),
                speedY: (isGold ? 0.022 : 0.036) + Math.random() * 0.068,
                driftAmp: 0.008 + Math.random() * 0.02,
                driftFreq: 0.55 + Math.random() * 1.25,
                phase: Math.random() * Math.PI * 2,
                rot: Math.random() * Math.PI,
                rotSpeed: (Math.random() - 0.5) * 0.85,
                alpha: 0.3 + Math.random() * 0.58,
                isGold,
                isFlake
            });
        }

        const bokeh = [];
        const bokehCount = W < 600 ? 10 : 16;
        const palette = ["224, 180, 107", "255, 226, 148", "180, 42, 54", "42, 104, 68"];
        for (let i = 0; i < bokehCount; i++) {
            bokeh.push({
                x: Math.random(),
                y: Math.random(),
                r: 0.045 + Math.random() * 0.08,
                color: palette[i % palette.length],
                baseAlpha: i % 4 === 2 ? 0.075 : (i % 4 === 3 ? 0.055 : 0.085),
                phase: Math.random() * Math.PI * 2,
                speed: 0.45 + Math.random() * 0.8
            });
        }

        function drawSnowflake(cx, cy, r, rot, alpha) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot);
            ctx.strokeStyle = `rgba(255, 250, 240, ${alpha})`;
            ctx.lineWidth = Math.max(0.8, r * 0.14);
            ctx.lineCap = "round";
            for (let i = 0; i < 6; i++) {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(0, -r);
                ctx.moveTo(0, -r * 0.55);
                ctx.lineTo(-r * 0.28, -r * 0.8);
                ctx.moveTo(0, -r * 0.55);
                ctx.lineTo(r * 0.28, -r * 0.8);
                ctx.stroke();
                ctx.rotate(Math.PI / 3);
            }
            ctx.restore();
        }

        let start = null;
        function tick(ts) {
            if (!start) start = ts;
            const t = (ts - start) / 1000;
            const minDim = Math.min(W, H);

            ctx.fillStyle = "#000000";
            ctx.fillRect(0, 0, W, H);

            const bgGrad = ctx.createRadialGradient(W / 2, H * 0.42, minDim * 0.05, W / 2, H * 0.45, Math.max(W, H) * 0.78);
            bgGrad.addColorStop(0, "rgba(42, 28, 12, 0.52)");
            bgGrad.addColorStop(0.45, "rgba(24, 10, 12, 0.34)");
            bgGrad.addColorStop(1, "rgba(0, 0, 0, 0.98)");
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, W, H);

            for (let i = 0; i < bokeh.length; i++) {
                const b = bokeh[i];
                const pulse = 0.7 + 0.3 * Math.sin(t * b.speed + b.phase);
                const br = b.r * minDim * 1.15;
                const g = ctx.createRadialGradient(b.x * W, b.y * H, 0, b.x * W, b.y * H, br);
                g.addColorStop(0, `rgba(${b.color}, ${b.baseAlpha * pulse})`);
                g.addColorStop(0.6, `rgba(${b.color}, ${b.baseAlpha * 0.3 * pulse})`);
                g.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(b.x * W, b.y * H, br, 0, Math.PI * 2);
                ctx.fill();
            }

            for (let i = 0; i < particles.length; i++) {
                const pt = particles[i];
                const py = ((pt.y + t * pt.speedY) % 1.12) - 0.06;
                const px = pt.x + Math.sin(t * pt.driftFreq + pt.phase) * pt.driftAmp;
                const sx = px * W;
                const sy = py * H;
                const twinkle = pt.isGold ? (0.45 + 0.55 * Math.sin(t * 3.6 + pt.phase)) : 1;
                const a = pt.alpha * twinkle;

                if (pt.isGold) {
                    ctx.save();
                    ctx.fillStyle = `rgba(255, 224, 140, ${a})`;
                    ctx.shadowColor = "#e0b46b";
                    ctx.shadowBlur = 8;
                    ctx.beginPath();
                    ctx.arc(sx, sy, pt.r, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (pt.isFlake) {
                    drawSnowflake(sx, sy, pt.r, pt.rot + t * pt.rotSpeed, a * 0.68);
                } else {
                    ctx.fillStyle = `rgba(255, 252, 246, ${a * 0.6})`;
                    ctx.beginPath();
                    ctx.arc(sx, sy, pt.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountStandby);
    } else {
        mountStandby();
    }
})();
