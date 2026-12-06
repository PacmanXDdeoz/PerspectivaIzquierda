// Perspectiva de Izquierda — JS principal (vanilla, sin dependencias)
//
// Bandera del anuncio/modal del último commit (assets/aviso.jpeg).
// =========================================================================
// Para REACTIVAR el anuncio automático en el futuro, cambia a `true`:
//   const ENABLE_COMMIT_ANNOUNCEMENT = true;
// El código del modal sigue intacto en index.html y en initAvisoModal().
// =========================================================================
const ENABLE_COMMIT_ANNOUNCEMENT = false;

// Mobile menu toggle + copy hex
// Changes (2026-06-09):
// - Toggle `aria-expanded` on the button for accessibility
// - Add/remove `menu-open` class on <body> to prevent scrolling when menu is open
// - Close menu when clicking outside the menu area
// - Preserve existing copy-hex behaviour
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  let closeMenu = () => {};
  if (toggle && menu) {
    // initialize aria state
    toggle.setAttribute("aria-expanded", "false");

    const openMenu = () => {
      menu.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
    };

    closeMenu = () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", (e) => {
      if (menu.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when a link is clicked
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => closeMenu())
    );

    // Close when clicking outside the mobile menu
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!menu.contains(target) && !toggle.contains(target) && menu.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  /* ---------- Tema: oscuro (predeterminado) / claro ----------
     El tema oscuro es el estado por defecto. Solo se restaura la
     preferencia guardada por el usuario ("light") desde localStorage.
     El icono (luna/sol) se sincroniza vía CSS en .pi-theme-toggle__icon. */
  const THEME_STORAGE_KEY = "pi-theme"; // valores: "dark" | "light"
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");

  const currentTheme = () =>
    document.body.classList.contains("theme-moderna") ? "light" : "dark";

  const applyTheme = (theme, persist) => {
    const isDark = theme !== "light";
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("theme-moderna", !isDark);
    // aria-pressed indica si el "tema claro" está activo (lectores de pantalla).
    themeButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(!isDark)));
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
      } catch (err) { /* modo privado / sin localStorage: no se guarda */ }
    }
  };

  if (themeButtons.length) {
    // El tema ya fue aplicado antes del primer pintado (script inline en <body>).
    applyTheme(currentTheme(), false);

    themeButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
        if (menu && menu.classList.contains("open")) {
          closeMenu();
        }
      });
    });
  }

  // Copy hex buttons (no functional changes)
  document.querySelectorAll("[data-copy-hex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const hex = btn.getAttribute("data-copy-hex");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex).then(() => {
          const original = btn.textContent;
          btn.textContent = "Copiado ✓";
          setTimeout(() => (btn.textContent = original), 1500);
        });
      }
    });
  });

  /* ---------- Modal de aviso (assets/aviso.jpeg) ----------
     Ventana emergente oculta por defecto. Se abre automáticamente al cargar
     la página y se cierra al: pulsar la (X) de la esquina superior derecha,
     hacer clic en el fondo/overlay (fuera del contenido) o pulsar Escape.
     Añadido 2026-09-25. JavaScript vainilla, sin dependencias externas. */
  const initAvisoModal = () => {
    const modal = document.querySelector("[data-modal]");
    if (!modal) return;

    const closeBtn = modal.querySelector(".pi-modal__close");
    let lastFocused = null;

    const openModal = () => {
      lastFocused = document.activeElement;
      modal.classList.add("is-open");
      document.body.classList.add("modal-open");
      // Enfocamos el botón de cierre para facilitar el uso con teclado.
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      // Devolvemos el foco al elemento previo por accesibilidad.
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    // Cierre con la (X) y con el overlay: ambos llevan [data-modal-close].
    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    // Cierre con la tecla Escape (solo si el modal está abierto).
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    // Apertura automática al cargar la página.
    openModal();
  };

  // Anuncio del último commit: desactivado por bandera (ver ENABLE_COMMIT_ANNOUNCEMENT).
  // Cambia la bandera a `true` en la parte superior de este archivo para reactivarlo.
  if (ENABLE_COMMIT_ANNOUNCEMENT) {
    initAvisoModal();
  }

  /* ---------- Galería: carrusel modal (fotos + videos) ----------
     Datos en js/gallery-data.js → window.PI_GALLERY.
     Funciones: botones anterior/siguiente, miniaturas, swipe táctil,
     teclado (←/→/Esc), cierre por clic fuera, y pausa automática de
     los videos al cambiar de diapositiva o cerrar el modal. */
  const initGallery = () => {
    const items = Array.isArray(window.PI_GALLERY) ? window.PI_GALLERY : [];
    const modal = document.querySelector("[data-gallery]");
    const openBtn = document.querySelector("[data-gallery-open]");
    const viewport = modal && modal.querySelector("[data-gallery-viewport]");
    const track = modal && modal.querySelector("[data-gallery-track]");
    const thumbsWrap = modal && modal.querySelector("[data-gallery-thumbs]");
    const counter = modal && modal.querySelector("[data-gallery-counter]");
    if (!modal || !openBtn || !viewport || !track || !thumbsWrap || !items.length) return;

    let index = 0;
    let lastFocused = null;
    const slides = [];
    const thumbs = [];

    /* --- Construcción de slides y miniaturas --- */
    items.forEach((item, i) => {
      const isVideo = item.type === "video";
      const slide = document.createElement("div");
      slide.className = "pi-gallery__slide" + (isVideo ? " pi-gallery__slide--video" : "");
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "diapositiva");
      slide.setAttribute("aria-label", `Elemento ${i + 1} de ${items.length}`);

      if (isVideo) {
        const frame = document.createElement("div");
        frame.className = "pi-gallery__video";
        const iframe = document.createElement("iframe");
        iframe.className = "pi-gallery__iframe";
        iframe.title = item.title || `Video ${i + 1} — Perspectiva de Izquierda`;
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        frame.appendChild(iframe);
        slide.appendChild(frame);
        slide.dataset.videoSrc = item.src;
      } else {
        const img = document.createElement("img");
        img.className = "pi-gallery__img";
        img.src = item.src;
        img.alt = item.alt || `Fotografía ${i + 1} del movimiento`;
        img.loading = "lazy";
        img.decoding = "async";
        slide.appendChild(img);
      }
      track.appendChild(slide);
      slides.push(slide);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "pi-gallery__thumb" + (isVideo ? " pi-gallery__thumb--video" : "");
      thumb.setAttribute("aria-label", isVideo ? `Ver video ${i + 1}` : `Ver foto ${i + 1}`);
      if (isVideo) {
        thumb.innerHTML = '<span class="pi-gallery__thumb-play" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
      } else {
        const tImg = document.createElement("img");
        tImg.src = item.src;
        tImg.alt = "";
        tImg.loading = "lazy";
        thumb.appendChild(tImg);
      }
      thumb.addEventListener("click", () => goTo(i));
      thumbsWrap.appendChild(thumb);
      thumbs.push(thumb);
    });

    /* --- Videos: se carga el src solo al activar la diapositiva y se
           pausa (postMessage API) al salir de ella o cerrar el modal --- */
    const setVideoActive = (slide, active) => {
      if (!slide || !slide.classList.contains("pi-gallery__slide--video")) return;
      const iframe = slide.querySelector("iframe");
      if (!iframe) return;
      if (active) {
        if (!iframe.getAttribute("src")) {
          const base = slide.dataset.videoSrc || "";
          iframe.src = base + (base.indexOf("?") === -1 ? "?" : "&") + "enablejsapi=1";
        }
      } else if (iframe.getAttribute("src")) {
        try {
          iframe.contentWindow.postMessage(
            '{"event":"command","func":"pauseVideo","args":""}', "*"
          );
        } catch (err) {
          // Sin API disponible: se descarta el src (detiene la reproducción).
          iframe.removeAttribute("src");
        }
      }
    };

    /* --- Render del estado actual --- */
    const render = () => {
      track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        slide.toggleAttribute("inert", !active);
        setVideoActive(slide, active);
      });
      thumbs.forEach((thumb, i) => {
        const active = i === index;
        thumb.classList.toggle("is-active", active);
        if (active) thumb.setAttribute("aria-current", "true");
        else thumb.removeAttribute("aria-current");
      });
      if (counter) counter.textContent = `${index + 1} / ${items.length}`;
    };

    const goTo = (nextIndex) => {
      const total = items.length;
      index = ((nextIndex % total) + total) % total;
      render();
    };
    const goNext = () => goTo(index + 1);
    const goPrev = () => goTo(index - 1);

    /* --- Apertura / cierre --- */
    const openModal = () => {
      lastFocused = document.activeElement;
      modal.classList.add("is-open");
      document.body.classList.add("pi-gallery-open");
      render();
      const closeBtn = modal.querySelector(".pi-gallery__close");
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      setVideoActive(slides[index], false); // pausa el video activo
      modal.classList.remove("is-open");
      document.body.classList.remove("pi-gallery-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };

    openBtn.addEventListener("click", openModal);
    modal.querySelectorAll("[data-gallery-close]").forEach((el) =>
      el.addEventListener("click", closeModal)
    );
    const prevBtn = modal.querySelector("[data-gallery-prev]");
    const nextBtn = modal.querySelector("[data-gallery-next]");
    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);

    /* --- Teclado: ← → Esc + trampa de foco --- */
    const getFocusable = () =>
      modal.querySelectorAll(".pi-gallery__close, [data-gallery-prev], [data-gallery-next], .pi-gallery__thumb");

    const trapFocus = (event) => {
      const list = Array.from(getFocusable());
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !modal.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !modal.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Tab") {
        trapFocus(event);
      }
    });

    /* --- Swipe táctil (móvil / tablet) --- */
    let dragging = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let dragDx = 0;

    viewport.addEventListener("touchstart", (event) => {
      if (event.touches.length !== 1) return;
      dragging = true;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      dragDx = 0;
      track.style.transition = "none";
    }, { passive: true });

    viewport.addEventListener("touchmove", (event) => {
      if (!dragging || event.touches.length !== 1) return;
      dragDx = event.touches[0].clientX - touchStartX;
      const dy = Math.abs(event.touches[0].clientY - touchStartY);
      // Gestión vertical: se cancela el arrastre y se deja scrollear la página.
      if (Math.abs(dragDx) < 8 && dy > 8) {
        dragging = false;
        dragDx = 0;
        track.style.transition = "";
        return;
      }
      track.style.transform = `translate3d(calc(${-index * 100}% + ${dragDx}px), 0, 0)`;
    }, { passive: true });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      track.style.transition = "";
      if (Math.abs(dragDx) > 50) {
        if (dragDx < 0) goNext();
        else goPrev();
      } else {
        render(); // retroceso a la posición actual
      }
      dragDx = 0;
    };
    viewport.addEventListener("touchend", endDrag, { passive: true });
    viewport.addEventListener("touchcancel", endDrag, { passive: true });
  };

  initGallery();
});
