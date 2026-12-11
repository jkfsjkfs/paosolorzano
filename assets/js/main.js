/* ==========================================================================
   Interacciones · Paola Solórzano
   Los datos provienen de window.SITE_CONFIG (assets/js/config.js).
   ========================================================================== */
(() => {
  "use strict";

  const CONFIG = window.SITE_CONFIG;
  const TRANSLATIONS = window.SITE_TRANSLATIONS;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLocale = "es";
  let revealObserver = null;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const pad = (n) => String(n).padStart(2, "0");
  const t = (key) => TRANSLATIONS?.[currentLocale]?.[key] ?? TRANSLATIONS?.es?.[key] ?? key;
  const localized = (item, key) =>
    currentLocale === "en" && item[`${key}En`] ? item[`${key}En`] : item[key];

  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  /* Carga una imagen y muestra el marcador elegante si el archivo no existe */
  function setImage(img, src) {
    const box = img.closest(".media");
    if (box) box.classList.remove("is-missing");
    img.onerror = () => box && box.classList.add("is-missing");
    img.src = src;
  }

  function buildWhatsAppUrl() {
    const { whatsappNumber, whatsappMessage } = CONFIG.contact;
    const base = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(t("whatsapp.message") || whatsappMessage || "")}`;
  }

  function hydrateContact() {
    const { contact, brand } = CONFIG;
    const whatsapp = buildWhatsAppUrl();

    $$("[data-whatsapp]").forEach((el) => (el.href = whatsapp));
    $$("[data-instagram]").forEach((el) => (el.href = contact.instagramUrl));
    $$("[data-email-link]").forEach((el) => (el.href = `mailto:${contact.email}`));
    $$("[data-email]").forEach((el) => (el.textContent = contact.email));
    $$("[data-instagram-bridal]").forEach((el) => (el.href = contact.bridalInstagramUrl));
    $$("[data-handle]").forEach((el) => (el.textContent = brand.handle));
    $$("[data-handle-bridal]").forEach((el) => (el.textContent = brand.bridalHandle));
    $$("[data-booking]").forEach((el) => {
      if (!contact.bookingUrl) return;
      el.href = contact.bookingUrl;
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-store]").forEach((el) => {
      if (!CONFIG.store.storeUrl) return;
      el.href = CONFIG.store.storeUrl;
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-domain]").forEach((el) => (el.textContent = brand.domain));
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  function renderGallery() {
    const root = $("#galeria");
    if (!root) return;

    root.innerHTML = CONFIG.gallery
      .map((item, i) => `
        <button class="gallery__item reveal" type="button" data-index="${i}" style="--d:${(i % 3) * 0.12}s" aria-label="${escapeHtml(`${t("lightbox.open")}: ${localized(item, "title")}`)}">
          <span class="media" data-placeholder="${pad(i + 1)}">
            <img data-gallery-src="${escapeHtml(item.src)}" alt="${escapeHtml(localized(item, "alt"))}" loading="lazy">
          </span>
          <span class="gallery__caption">
            <span class="gallery__cat">${escapeHtml(localized(item, "category"))}</span>
            <span class="gallery__title">${escapeHtml(localized(item, "title"))}</span>
          </span>
        </button>`)
      .join("");

    $$("img[data-gallery-src]", root).forEach((img) => setImage(img, img.dataset.gallerySrc));
  }

  function renderStore() {
    const root = $("#tienda-productos");
    if (!root) return;

    const products = CONFIG.store.products || [];
    if (!products.length) {
      root.innerHTML = `<p class="store__empty">${escapeHtml(t("store.empty"))}</p>`;
      return;
    }

    root.innerHTML = products
      .map((product, i) => `
        <a class="product reveal" href="${escapeHtml(product.url || "#contacto")}"${product.url ? ' target="_blank" rel="noopener"' : ""} style="--d:${(i % 3) * 0.1}s">
          <span class="media" data-placeholder="${pad(i + 1)}">
            <img data-gallery-src="${escapeHtml(product.image)}" alt="${escapeHtml(localized(product, "name"))}" loading="lazy">
          </span>
          <span class="product__name">${escapeHtml(localized(product, "name"))}</span>
          <span class="product__price">${escapeHtml(product.price || "")}</span>
        </a>`)
      .join("");

    $$("img[data-gallery-src]", root).forEach((img) => setImage(img, img.dataset.gallerySrc));
  }

  function renderServices() {
    const list = $("#servicios-lista");
    if (!list) return;

    list.innerHTML = CONFIG.services
      .map((service, i) => {
        const thumb = CONFIG.gallery[service.preview];
        return `
        <article class="service reveal" data-preview="${service.preview}" style="--d:${i * 0.08}s">
          <span class="service__num">${pad(i + 1)}</span>
          <div>
            <h3 class="service__title">${escapeHtml(localized(service, "title"))}</h3>
            <p class="service__desc">${escapeHtml(localized(service, "description"))}</p>
            <span class="media service__thumb" data-placeholder="${pad(service.preview + 1)}">
              <img data-gallery-src="${escapeHtml(thumb.src)}" alt="" loading="lazy">
            </span>
            <a class="service__link" href="#contacto" data-service="${escapeHtml(service.title)}">${escapeHtml(t("services.request"))}</a>
          </div>
        </article>`;
      })
      .join("");

    $$("img[data-gallery-src]", list).forEach((img) => setImage(img, img.dataset.gallerySrc));
  }

  function setPreview(index) {
    const img = $("#servicios-preview");
    const item = CONFIG.gallery[index];
    if (!img || !item || img.dataset.current === item.src) return;

    img.dataset.current = item.src;
    img.alt = localized(item, "alt");
    setImage(img, item.src);
  }

  function initServices() {
    const list = $("#servicios-lista");
    if (!list) return;

    const previewFrom = (event) => {
      const row = event.target.closest(".service");
      if (row) setPreview(Number(row.dataset.preview));
    };
    list.addEventListener("mouseover", previewFrom);
    list.addEventListener("focusin", previewFrom);

    setPreview(CONFIG.services[0].preview);
  }

  function renderServiceOptions() {
    const select = $("#servicio");
    if (!select) return;

    const previousValue = select.value;
    const options = CONFIG.services
      .map((service) => `<option value="${escapeHtml(service.title)}">${escapeHtml(localized(service, "title"))}</option>`)
      .join("");
    select.innerHTML = `<option value="" disabled selected>${escapeHtml(t("form.service.placeholder"))}</option>${options}<option value="Otro">${escapeHtml(t("form.service.other"))}</option>`;
    if (previousValue) select.value = previousValue;
  }

  function applyLocale(locale) {
    currentLocale = TRANSLATIONS?.[locale] ? locale : "es";
    document.documentElement.lang = currentLocale === "es" ? "es-CO" : "en";
    document.documentElement.dataset.locale = currentLocale;

    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    $$("[data-i18n-alt]").forEach((el) => {
      el.alt = t(el.dataset.i18nAlt);
    });
    $$("[data-i18n-content]").forEach((el) => {
      el.content = t(el.dataset.i18nContent);
    });
    $$("[data-locale]").forEach((button) => {
      const active = button.dataset.locale === currentLocale;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });

    const title = $("title");
    const description = $('meta[name="description"]');
    if (title) title.textContent = t("meta.title");
    if (description) description.content = t("meta.description");

    hydrateContact();
    renderGallery();
    renderServices();
    renderServiceOptions();
    renderStore();

    try {
      localStorage.setItem("paosolorzano-locale", currentLocale);
    } catch {
      // El idioma sigue funcionando aunque el navegador bloquee almacenamiento local.
    }

    initReveal();
  }

  function initServiceLinks() {
    const select = $("#servicio");
    if (!select) return;

    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-service]");
      if (!link) return;

      const title = link.dataset.service;
      const exists = Array.from(select.options).some((option) => option.value === title);
      select.value = exists ? title : "Otro";
    });
  }

  function initLightbox() {
    const dialog = $("#lightbox");
    const gallery = $("#galeria");
    if (!dialog || !gallery) return;

    const img = $("img", dialog);
    const caption = $(".lightbox__caption", dialog);
    const count = $(".lightbox__count", dialog);
    let current = 0;

    const show = (index) => {
      const total = CONFIG.gallery.length;
      current = (index + total) % total;
      const item = CONFIG.gallery[current];

      img.alt = localized(item, "alt");
      setImage(img, item.src);
      caption.textContent = `${localized(item, "category")} — ${localized(item, "title")}`;
      count.textContent = `${pad(current + 1)} / ${pad(total)}`;
    };

    gallery.addEventListener("click", (event) => {
      const button = event.target.closest(".gallery__item");
      if (!button) return;

      show(Number(button.dataset.index));
      dialog.showModal();
    });

    $(".lightbox__prev", dialog).addEventListener("click", () => show(current - 1));
    $(".lightbox__next", dialog).addEventListener("click", () => show(current + 1));
    $(".lightbox__close", dialog).addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.classList.contains("lightbox__figure")) dialog.close();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  function initNav() {
    const nav = $("#nav");
    const toggle = $(".nav__toggle");
    const menu = $("#menu");

    const setMenu = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t("menu.close") : t("menu.open"));
      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setMenu(false)));
    $$("[data-locale]").forEach((button) => {
      button.addEventListener("click", () => {
        applyLocale(button.dataset.locale);
        if (menu.classList.contains("is-open")) setMenu(false);
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) setMenu(false);
    });

    const links = $$(".nav__links a");
    const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => spy.observe(section));

    return nav;
  }

  function initParallaxAndScroll(nav) {
    const items = $$("[data-parallax]");
    let ticking = false;

    const update = () => {
      ticking = false;
      nav.classList.toggle("is-scrolled", window.scrollY > 40);

      const vh = window.innerHeight;
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;

        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        const speed = Number(el.dataset.parallax) || 0.08;
        el.style.setProperty("--py", (progress * speed * -100).toFixed(2));
        el.style.setProperty("--parallax-offset", `${(progress * speed * -32).toFixed(2)}px`);
      });
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  }

  function initReveal() {
    const items = $$(".reveal:not(.is-visible)");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
    }

    items.forEach((item) => revealObserver.observe(item));
  }

  function initForm() {
    const form = $("#form-contacto");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      $(".form__note", form).hidden = false;
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedLocale = "es";
    try {
      savedLocale = localStorage.getItem("paosolorzano-locale") || "es";
    } catch {
      // Español es el idioma predeterminado cuando localStorage no está disponible.
    }
    applyLocale(savedLocale);

    $$("img[data-image]").forEach((img) => setImage(img, CONFIG.images[img.dataset.image]));

    const nav = initNav();
    initParallaxAndScroll(nav);
    initServices();
    initServiceLinks();
    initLightbox();
    initForm();
    initReveal();
  });
})();
