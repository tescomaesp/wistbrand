/* =========================================================
   WIST BRAND · script principal (vanilla JS, sin dependencias)
   ========================================================= */

/* Respaldo de imágenes: si /img/<archivo> no existe todavía,
   se carga la misma foto desde el CDN de Wix. */
const WIX_CDN = "https://static.wixstatic.com/media/";
const imgSrc = (file) => "img/" + file;

function attachFallback(img) {
  img.addEventListener(
    "error",
    () => {
      const file = img.dataset.file;
      if (file && !img.dataset.fellBack) {
        img.dataset.fellBack = "1";
        img.src = WIX_CDN + file + "/v1/fill/w_900,h_1100,al_c,q_85,enc_auto/" + file;
      }
    },
    { once: false }
  );
}

const euro = (n) =>
  n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

/* ---------- Menú móvil ---------- */
function initMenu() {
  const btn = document.querySelector(".nav-toggle");
  const menu = document.getElementById("main-menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    if (!open) {
      const bottom = document.querySelector(".site-header").getBoundingClientRect().bottom;
      menu.style.top = bottom + "px";
      menu.style.height = `calc(100dvh - ${bottom}px)`;
    }
    btn.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("is-open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    })
  );
}

/* ---------- Botón de compra ---------- */
function buyButton(p, extraClass = "") {
  if (p.soldOut) {
    return `<span class="btn btn-disabled ${extraClass}" aria-disabled="true">Agotado</span>`;
  }
  if (!p.stripe) {
    return `<span class="btn btn-disabled ${extraClass}" aria-disabled="true" title="Añade el enlace de Stripe en products.js">Próximamente</span>`;
  }
  return `<a class="btn btn-dark ${extraClass}" href="${p.stripe}" target="_blank" rel="noopener">Comprar ahora</a>`;
}

/* ---------- Tarjeta de producto ---------- */
function productCard(p, { showButton = true } = {}) {
  const img1 = p.images[0];
  const img2 = p.images[1] || p.images[0];
  return `
  <article class="card" data-category="${p.category}">
    <button class="card-media" type="button" data-open="${p.id}" aria-label="Ver ${p.name}">
      ${p.ribbon ? `<span class="ribbon">${p.ribbon}</span>` : ""}
      ${p.soldOut ? `<span class="ribbon ribbon-soldout">Agotado</span>` : ""}
      <img class="img-main" src="${imgSrc(img1)}" data-file="${img1}" alt="${p.name}" loading="lazy" width="600" height="750">
      <img class="img-hover" src="${imgSrc(img2)}" data-file="${img2}" alt="" aria-hidden="true" loading="lazy" width="600" height="750">
    </button>
    <div class="card-body">
      <h3 class="card-title"><button type="button" data-open="${p.id}">${p.name}</button></h3>
      <p class="card-desc">${p.short}</p>
      <p class="card-price">${euro(p.price)}</p>
      ${showButton ? buyButton(p, "btn-block") : ""}
    </div>
  </article>`;
}

function renderGrids() {
  document.querySelectorAll("[data-products]").forEach((grid) => {
    const filter = grid.dataset.products;
    const list =
      filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.tags.includes(filter));
    grid.innerHTML = list.map((p) => productCard(p)).join("");
  });
  document.querySelectorAll("img[data-file]").forEach(attachFallback);
}

/* ---------- Filtros del catálogo ---------- */
function initFilters() {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  const apply = (cat) => {
    bar.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === cat))
    );
    document.querySelectorAll("#catalog-grid .card").forEach((c) => {
      c.hidden = !(cat === "all" || c.dataset.category === cat);
    });
  };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-filter]");
    if (!b) return;
    apply(b.dataset.filter);
    history.replaceState(null, "", b.dataset.filter === "all" ? "#" : "#" + b.dataset.filter.toLowerCase());
  });
  const hash = decodeURIComponent(location.hash.slice(1)).toLowerCase();
  const match = [...bar.querySelectorAll("button")].find(
    (b) => b.dataset.filter.toLowerCase() === hash
  );
  if (match) apply(match.dataset.filter);
}

/* ---------- Ficha de producto (modal) ---------- */
function initModal() {
  const dialog = document.getElementById("product-dialog");
  if (!dialog) return;

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open]");
    if (!trigger) return;
    const p = PRODUCTS.find((x) => x.id === trigger.dataset.open);
    if (p) openProduct(p);
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    const thumb = e.target.closest("[data-thumb]");
    if (thumb) {
      const main = dialog.querySelector(".pd-main");
      main.dataset.fellBack = "";
      main.dataset.file = thumb.dataset.thumb;
      main.src = imgSrc(thumb.dataset.thumb);
      dialog.querySelectorAll("[data-thumb]").forEach((t) =>
        t.setAttribute("aria-current", String(t === thumb))
      );
    }
  });

  function openProduct(p) {
    const guide = p.sizeGuide ? SIZE_GUIDES[p.sizeGuide] : null;
    dialog.querySelector(".pd").innerHTML = `
      <button class="pd-close" type="button" data-close aria-label="Cerrar">&times;</button>
      <div class="pd-gallery">
        <img class="pd-main" src="${imgSrc(p.images[0])}" data-file="${p.images[0]}" alt="${p.name}">
        <div class="pd-thumbs">
          ${p.images
            .map(
              (f, i) =>
                `<button type="button" data-thumb="${f}" aria-current="${i === 0}" aria-label="Foto ${i + 1}"><img src="${imgSrc(f)}" data-file="${f}" alt="" loading="lazy"></button>`
            )
            .join("")}
        </div>
      </div>
      <div class="pd-info">
        ${p.ribbon ? `<span class="ribbon ribbon-static">${p.ribbon}</span>` : ""}
        <h2 id="pd-title">${p.name}</h2>
        <p class="pd-price">${euro(p.price)}</p>
        <ul class="pd-details">${p.details.map((d) => `<li>${d}</li>`).join("")}</ul>
        ${p.sizes.length ? `<p class="pd-label">Tallas disponibles</p><div class="pd-sizes">${p.sizes.map((s) => `<span>${s}</span>`).join("")}</div><p class="pd-note">Elegirás tu talla en la página de pago segura.</p>` : ""}
        ${buyButton(p, "btn-block")}
        <details class="pd-acc" open>
          <summary>¿Por qué deberías comprar este producto?</summary>
          <p>${p.description}</p>
        </details>
        ${
          guide
            ? `<details class="pd-acc"><summary>Guía de tallas</summary>
              <table class="size-table"><thead><tr><th>Talla</th><th>Ancho</th><th>Largo</th></tr></thead>
              <tbody>${guide.map((r) => `<tr><th>${r[0]}</th><td>${r[1]} cm</td><td>${r[2]} cm</td></tr>`).join("")}</tbody></table>
              </details>`
            : ""
        }
        <details class="pd-acc">
          <summary>Envíos y devoluciones</summary>
          <p>Envío en 2/3 días laborables. Gratis a partir de 70&nbsp;€ (4,50&nbsp;€ en el resto). Cambios y devoluciones durante 14 días laborables. <a href="politica-envio.html">Envíos</a> · <a href="politica-devoluciones.html">Devoluciones</a>.</p>
        </details>
      </div>`;
    dialog.querySelectorAll("img[data-file]").forEach(attachFallback);
    dialog.showModal();
  }
}

/* ---------- Formularios Formspree (envío sin recargar) ---------- */
function initForms() {
  document.querySelectorAll("form[data-ajax]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      const status = form.querySelector(".form-status");
      if (form.action.includes("TU_ID_AQUI")) {
        e.preventDefault();
        status.textContent = "Formulario pendiente de configurar (falta el ID de Formspree).";
        status.className = "form-status is-error";
        return;
      }
      e.preventDefault();
      status.textContent = "Enviando…";
      status.className = "form-status";
      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error();
        form.reset();
        status.textContent = "¡Gracias! Hemos recibido tu mensaje y te responderemos muy pronto.";
        status.className = "form-status is-ok";
      } catch {
        status.textContent = "No se ha podido enviar. Escríbenos a info.wistbrand@gmail.com";
        status.className = "form-status is-error";
      }
    });
  });
}

/* ---------- Enviar vídeo (Cloudinary + WeTransfer) ---------- */
const CLOUDINARY = { cloudName: "ksenrger", uploadPreset: "wist_videos_nfc" };

function initVideoForm() {
  const form = document.getElementById("video-form");
  if (!form) return;
  const urlField = document.getElementById("video-url");
  const status = document.getElementById("upload-status");
  const wt = document.getElementById("wt-link");
  let mode = "upload";

  // Código de pedido desde la URL (?pedido=...)
  const params = new URLSearchParams(location.search);
  const pedido = params.get("pedido") || params.get("session_id");
  if (pedido) form.querySelector("#v-pedido").value = pedido;

  // Pestañas
  form.querySelectorAll("[data-tab]").forEach((tab) =>
    tab.addEventListener("click", () => {
      mode = tab.dataset.tab;
      form.querySelectorAll("[data-tab]").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      form.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== mode));
    })
  );

  // Subida directa con el widget de Cloudinary
  const btn = document.getElementById("upload-btn");
  const configured = !CLOUDINARY.cloudName.startsWith("TU_");
  if (!configured) {
    // Sin configurar: se usa solo WeTransfer
    form.querySelector('[data-tab="wetransfer"]').click();
    form.querySelector('[data-tab="upload"]').hidden = true;
  }
  let widget = null;
  btn.addEventListener("click", () => {
    if (!window.cloudinary) {
      status.textContent = "Cargando el subidor… vuelve a pulsar en un segundo.";
      return;
    }
    if (!widget) {
      widget = window.cloudinary.createUploadWidget(
        {
          cloudName: CLOUDINARY.cloudName,
          uploadPreset: CLOUDINARY.uploadPreset,
          sources: ["local", "camera"],
          resourceType: "video",
          multiple: false,
          maxFileSize: 100000000,
          folder: "pedidos-nfc",
          language: "es",
          text: { es: { or: "o", menu: { files: "Mis archivos", camera: "Cámara" }, local: { browse: "Elegir vídeo", dd_title_single: "Arrastra tu vídeo aquí" } } },
        },
        (err, res) => {
          if (err) { status.textContent = "No se pudo subir. Prueba con WeTransfer."; return; }
          if (res.event === "success") {
            urlField.value = res.info.secure_url;
            status.textContent = "✓ Vídeo subido: " + res.info.original_filename + "." + res.info.format;
            status.className = "upload-status is-ok";
            btn.textContent = "Cambiar vídeo";
          }
        }
      );
    }
    widget.open();
  });
  if (configured) {
    const s = document.createElement("script");
    s.src = "https://upload-widget.cloudinary.com/latest/global/all.js";
    s.async = true;
    document.head.appendChild(s);
  }

  // Validación antes de enviar
  form.addEventListener("submit", (e) => {
    const st = form.querySelector(".form-status");
    if (mode === "wetransfer") urlField.value = wt.value.trim();
    let msg = "";
    if (!form.querySelector("#v-pedido").value.trim()) msg = "Indica tu número de pedido.";
    else if (!form.querySelector("#v-email").checkValidity()) msg = "Indica un email válido.";
    else if (!urlField.value) msg = mode === "upload" ? "Sube tu vídeo antes de enviar." : "Pega el enlace de WeTransfer.";
    else if (!form.querySelector('input[name="prenda"]:checked')) msg = "Marca al menos una prenda.";
    else if (!form.querySelector('input[type=checkbox][required]').checked) msg = "Acepta la política de privacidad.";
    if (msg) {
      e.preventDefault();
      e.stopImmediatePropagation();
      st.textContent = msg;
      st.className = "form-status is-error";
    }
  }, true);
}

/* ---------- Año del footer ---------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  renderGrids();
  initFilters();
  initModal();
  initVideoForm();
  initForms();
  initYear();
  document.querySelectorAll("img[data-file]").forEach(attachFallback);
});
