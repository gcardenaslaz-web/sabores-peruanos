/* =========================================================
   Sabores Peruanos — interacciones del sitio
   JavaScript puro, sin librerías.
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     Configuración editable
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = "51999888777"; // ← cambia por tu número real (código de país + número)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  /* ---------------------------------------------------------
     1. Header con fondo al hacer scroll
     --------------------------------------------------------- */
  const header = $(".site-header");
  let lastScrollY = -1;

  function onScrollHeader() {
    if (!header) return;
    const y = window.scrollY;
    if (Math.abs(y - lastScrollY) < 4) return;
    lastScrollY = y;
    header.classList.toggle("is-scrolled", y > 24);
  }

  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------------------------------------------------------
     2. Menú móvil
     --------------------------------------------------------- */
  const navToggle = $(".nav-toggle");
  const siteNav = $("#site-nav");
  const navLinks = $$(".nav-list a, .nav-cta", siteNav || document);

  function setNavOpen(open, returnFocus) {
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");

    if (open) {
      const first = $("a", siteNav);
      if (first) first.focus({ preventScroll: true });
    } else if (returnFocus) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      setNavOpen(!document.body.classList.contains("nav-open"), false);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !document.body.classList.contains("nav-open")) return;
      setNavOpen(false, true);
    });

    // Mantiene el foco dentro del panel mientras está abierto
    siteNav.addEventListener("keydown", (event) => {
      if (event.key !== "Tab" || !document.body.classList.contains("nav-open")) return;
      const focusables = $$("a, button", siteNav).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && document.body.classList.contains("nav-open")) {
        setNavOpen(false, false);
      }
    });
  }

  /* ---------------------------------------------------------
     3. Enlace activo según la sección visible
     --------------------------------------------------------- */
  const navAnchors = $$(".nav-list a");
  const trackedSections = ["nosotros", "carta", "reservas", "contacto"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveLink() {
    const offset = 150;
    let currentId = "top";

    trackedSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) currentId = section.id;
    });

    navAnchors.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveLink();
        onScrollHeader();
        ticking = false;
      });
    },
    { passive: true }
  );
  updateActiveLink();

  /* ---------------------------------------------------------
     4. Animaciones de aparición
     --------------------------------------------------------- */
  const revealItems = $$(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------
     5. Contadores de "Nosotros"
     --------------------------------------------------------- */
  const counters = $$(".counter");
  const numberFormat = new Intl.NumberFormat("es-PE");

  function animateCounter(el) {
    const target = Number(el.dataset.count) || 0;

    if (prefersReducedMotion) {
      el.textContent = numberFormat.format(target);
      return;
    }

    const duration = 1300;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = numberFormat.format(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((counter) => counterObserver.observe(counter));
    }
  }

  /* ---------------------------------------------------------
     6. Filtros de la carta
     --------------------------------------------------------- */
  const tabs = $$(".tab");
  const dishes = $$(".dish");
  const menuCount = $("#menu-count");

  function applyFilter(filter) {
    let visible = 0;

    dishes.forEach((dish) => {
      const matches = filter === "all" || dish.dataset.category === filter;
      dish.hidden = !matches;
      if (matches) {
        visible += 1;
        // Por si la tarjeta aún no había entrado en pantalla
        dish.classList.add("is-visible");
      }
    });

    if (menuCount) {
      menuCount.textContent = visible === 1 ? "1 plato" : visible + " platos";
    }

    tabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => applyFilter(tab.dataset.filter));
  });

  /* ---------------------------------------------------------
     7. Lightbox de los platos
     --------------------------------------------------------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxTitle = $("#lightbox-title");
  const lightboxDesc = $("#lightbox-desc");
  const lastFocused = { el: null };

  if (lightbox && lightboxImg && lightboxTitle) {
    $$(".dish-zoom").forEach((button) => {
      button.addEventListener("click", () => {
        lastFocused.el = button;
        lightboxImg.src = button.dataset.img || "";
        lightboxImg.alt = "Vista ampliada de " + (button.dataset.title || "el plato");
        lightboxTitle.textContent = button.dataset.title || "";
        lightboxDesc.textContent = button.dataset.desc || "";
        lightbox.showModal();
      });
    });

    $("[data-close]", lightbox).addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      lightboxImg.removeAttribute("src");
      if (lastFocused.el) lastFocused.el.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------
     8. Formulario de reservas → WhatsApp
     --------------------------------------------------------- */
  const form = $("#reservation-form");
  const dateInput = $("#fecha");

  function toISODate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  if (dateInput) {
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 120);
    dateInput.min = toISODate(today);
    dateInput.max = toISODate(maxDate);
  }

  function setError(field, message) {
    const wrapper = field.closest(".field");
    const errorEl = wrapper ? $(".field-error", wrapper) : null;
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateField(field) {
    const value = field.value.trim();
    let message = "";

    if (field.hasAttribute("required") && !value) {
      message = "Este campo es obligatorio.";
    } else if (field.id === "nombre" && value.length < 2) {
      message = "Escribe tu nombre completo.";
    } else if (field.id === "telefono" && value.replace(/\D/g, "").length < 6) {
      message = "Ingresa un teléfono válido.";
    } else if (field.id === "fecha" && value) {
      const selected = new Date(value + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) message = "Elige una fecha de hoy en adelante.";
    }

    setError(field, message);
    return !message;
  }

  if (form) {
    const requiredFields = $$("input[required], select[required]", form);

    requiredFields.forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".field").classList.contains("has-error")) validateField(field);
      });
      field.addEventListener("change", () => validateField(field));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const status = $("#form-status");
      let firstInvalid = null;

      requiredFields.forEach((field) => {
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        if (status) {
          status.style.color = "#a33";
          status.textContent = "Revisa los campos marcados para continuar.";
        }
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const nombre = String(data.get("nombre") || "").trim();
      const telefono = String(data.get("telefono") || "").trim();
      const fecha = String(data.get("fecha") || "");
      const hora = String(data.get("hora") || "");
      const personas = String(data.get("personas") || "");
      const notas = String(data.get("notas") || "").trim();

      const fechaLegible = fecha
        ? new Date(fecha + "T00:00:00").toLocaleDateString("es-PE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "";

      const lineas = [
        "Hola, quisiera reservar una mesa en Sabores Peruanos.",
        "",
        "*Nombre:* " + nombre,
        "*Teléfono:* " + telefono,
        "*Fecha:* " + fechaLegible,
        "*Hora:* " + hora,
        "*Personas:* " + personas,
      ];

      if (notas) lineas.push("*Notas:* " + notas);

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lineas.join("\n"));
      const win = window.open(url, "_blank", "noopener");

      if (status) {
        status.style.color = "";
        status.textContent = win
          ? "¡Listo! Abrimos WhatsApp con tu reserva."
          : "Abre WhatsApp para enviar tu reserva.";
      }

      if (!win) window.location.href = url;
    });
  }

  /* ---------------------------------------------------------
     9. Año del footer
     --------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
