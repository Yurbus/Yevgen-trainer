
(function () {
    const PAGES = ["home", "massage", "training", "rehabilitation", "about", "contact"];
    const TELEGRAM_HREF = "https://t.me/yurbuss";
    const WHATSAPP_HREF = "https://wa.me/3809911234578";

    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    function setMenuOpen(open) {
    if (!mobileToggle || !mobileNav) return;
    mobileNav.classList.toggle("is-open", open);
    mobileToggle.setAttribute("aria-expanded", String(open));
    // mobileToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileToggle.setAttribute("aria-label", open ? "Закрити меню навігації" : "Відкрити меню навігації");
    }

    if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
        setMenuOpen(!mobileNav.classList.contains("is-open"));
    });
    }

    function getPageFromHash() {
    const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
    return PAGES.includes(hash) ? hash : "home";
    }

    function showPage(pageId, scrollTop) {
    const target = PAGES.includes(pageId) ? pageId : "home";
    PAGES.forEach(function (id) {
        const el = document.getElementById("page-" + id);
        if (el) {
        const active = id === target;
        el.classList.toggle("is-active", active);
        if (active && el.dataset.title) {
            document.title = el.dataset.title;
        }
        }
    });

    document.querySelectorAll("[data-nav]").forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-nav") === target);
    });

    setMenuOpen(false);
    if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" });
    }

    document.querySelectorAll("[data-nav]").forEach(function (link) {
    link.addEventListener("click", function (e) {
        const page = link.getAttribute("data-nav");
        if (!page) return;
        e.preventDefault();
        if (window.location.hash !== "#" + page) {
        window.location.hash = page;
        } else {
        showPage(page, true);
        }
    });
    });

    window.addEventListener("hashchange", function () {
    showPage(getPageFromHash(), true);
    });

    showPage(getPageFromHash(), false);

    // Contact form handler
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("contact-name");
    const serviceSelect = document.getElementById("contact-service");
    const messageInput = document.getElementById("contact-message");
    const errorEl = document.getElementById("contact-error");
    const statusEl = document.getElementById("contact-status");
    const statusText = document.getElementById("contact-status-text");
    const whatsappBtn = document.getElementById("send-whatsapp-btn");

    function clearError() {
    if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.remove("is-visible");
    }
    }

    if (nameInput) nameInput.addEventListener("input", clearError);
    if (messageInput) messageInput.addEventListener("input", clearError);

    function openMessenger(target) {
    const name = (nameInput ? nameInput.value : "").trim();
    const service = serviceSelect ? serviceSelect.value : "";
    const message = (messageInput ? messageInput.value : "").trim();

    if (!name) {
        errorEl.textContent = "Будь ласка, введіть своє ім’я перед відправленням.";
        errorEl.classList.add("is-visible");
        statusEl.classList.remove("is-visible");
        return;
    }
    if (!message) {
        errorEl.textContent = "Будь ласка, коротко опишіть свою мету або питання.";
        errorEl.classList.add("is-visible");
        statusEl.classList.remove("is-visible");
        return;
    }

    clearError();
    statusText.textContent = "Opening your pre-filled message in " + (target === "telegram" ? "Telegram" : "WhatsApp") + ".";
    statusEl.classList.add("is-visible");

    const encoded = encodeURIComponent(
        "Hello Yevgen! My name is " + name + ". I am interested in: " + service + ". " + message
    );
    const base = target === "whatsapp" ? WHATSAPP_HREF : TELEGRAM_HREF;
    window.open(base + "?text=" + encoded, "_blank", "noopener,noreferrer");
    }

    if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        openMessenger("telegram");
    });
    }
    if (whatsappBtn) {
    whatsappBtn.addEventListener("click", function () {
        openMessenger("whatsapp");
    });
    }
})();