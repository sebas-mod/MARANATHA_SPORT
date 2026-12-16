/* ============================================================
   MARANATHA SPORT · Página del catálogo
   ------------------------------------------------------------
   Este archivo tiene el diseño y el funcionamiento de la página.
   Para cambiar productos, fotos, videos o tallas, edita
   "productos.js".
   ============================================================ */

(function () {
  "use strict";

  function normalizeSizes(sizes) {
    if (!Array.isArray(sizes)) return [];
    return sizes.map((s) => {
      if (typeof s === "number" || typeof s === "string") {
        return { talla: s, unidades: 1 };
      }
      if (s && typeof s === "object") {
        const u = Number(s.unidades);
        return { talla: s.talla, unidades: isNaN(u) ? 1 : u };
      }
      return null;
    }).filter((s) => s && s.talla != null && s.unidades > 0);
  }
  function normalizeProduct(p) {
    if (!p || typeof p !== "object") return p;
    return Object.assign({}, p, { sizes: normalizeSizes(p.sizes) });
  }
  const PRODUCTS = Array.isArray(window.PRODUCTOS) ? window.PRODUCTOS.map(normalizeProduct) : [];

  /* ==========================================================
     1) ESTILOS
     ========================================================== */
  const CSS = `
:root {
  --bg: #d4e8f7;          /* azul semi claro */
  --bg-soft: #e6f2fb;
  --ink: #1d2b3a;
  --ink-soft: #52677d;
  --dark: #1c1c1c;
  --dark-2: #2b2b2b;
  --accent: #1f6fb2;
  --white: #ffffff;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

[hidden] { display: none !important; }

html { scroll-behavior: smooth; }

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--bg);
  color: var(--ink);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }

/* ---------- Encabezado ---------- */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  height: 60px;
  background: var(--dark);
  color: var(--white);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  color: var(--white);
}
.icon-btn:hover { background: rgba(255,255,255,.12); }

.brand {
  flex: 1;
  font-size: 17px;
  letter-spacing: 2.5px;
  font-weight: 400;
  color: #e9e9e9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- Buscador ---------- */
.searchbar {
  position: sticky;
  top: 60px;
  z-index: 29;
  background: var(--dark-2);
  display: flex;
  align-items: center;
  padding: 8px 12px;
  gap: 8px;
}
.searchbar input {
  flex: 1;
  height: 42px;
  border-radius: 8px;
  border: 1px solid #4a4a4a;
  background: #333;
  color: #fff;
  padding: 0 14px;
  font-size: 15px;
  outline: none;
}
.searchbar input::placeholder { color: #9a9a9a; }
.searchbar input:focus { border-color: #6fb0e6; }

/* ---------- Menú lateral ---------- */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.5);
  opacity: 0;
  pointer-events: none;
  transition: opacity .25s;
  z-index: 40;
}
.overlay.show { opacity: 1; pointer-events: auto; }

.drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(310px, 80vw);
  background: var(--dark-2);
  color: #e8e8e8;
  z-index: 50;
  transform: translateX(-105%);
  transition: transform .28s ease;
  overflow-y: auto;
  padding: 18px 0 30px;
  display: flex;
  flex-direction: column;
}
.drawer.show { transform: translateX(0); }

.drawer-close {
  align-self: flex-start;
  width: 44px;
  height: 44px;
  margin: 0 0 8px 12px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ddd;
  background: rgba(255,255,255,.06);
}
.drawer-close:hover { background: rgba(255,255,255,.14); }

.menu { list-style: none; }
.menu > li > a,
.sub-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 13px 26px;
  font-size: 15px;
  letter-spacing: .6px;
  color: #e8e8e8;
  text-align: left;
}
.menu > li > a:hover,
.sub-toggle:hover { background: rgba(255,255,255,.07); }

.menu a.active { color: #7fc0f0; font-weight: 700; }

.sub-toggle .chev { font-size: 14px; color: #bbb; transition: transform .2s; display: inline-block; }
.has-sub:not(.open) .sub-toggle .chev { transform: rotate(180deg); }
.has-sub:not(.open) .submenu { display: none; }

.submenu { list-style: none; }
.submenu a {
  display: block;
  padding: 11px 26px 11px 48px;
  font-size: 14px;
  letter-spacing: .6px;
  color: #dcdcdc;
}
.submenu a:hover { background: rgba(255,255,255,.07); }

.drawer-foot {
  margin-top: auto;
  padding: 26px 26px 0;
  font-size: 12px;
  letter-spacing: 1px;
  color: #8f9aa6;
  text-transform: uppercase;
}

/* ---------- Portada ---------- */
.hero {
  --fondo: none;
  background-color: #2a2e33;
  background-image:
    linear-gradient(180deg, rgba(8, 10, 14, .28) 0%, rgba(8, 10, 14, .62) 100%),
    var(--fondo),
    linear-gradient(180deg, #3a3f45 0%, #2a2e33 100%);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #fff;
  text-align: center;
  padding: 54px 20px 58px;
  position: relative;
  overflow: hidden;
}
.hero.con-fondo {
  min-height: 48vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hero::before,
.hero::after {
  content: "";
  position: absolute;
  background: rgba(255,255,255,.05);
  transform: rotate(-18deg);
}
.hero::before { width: 260px; height: 420px; top: -160px; left: -80px; }
.hero::after { width: 320px; height: 420px; bottom: -220px; right: -90px; }
.hero.con-fondo::before,
.hero.con-fondo::after { display: none; }
.hero.con-fondo h1 { text-shadow: 0 3px 14px rgba(0, 0, 0, .7); }

.hero h1 {
  position: relative;
  z-index: 1;
  font-size: clamp(28px, 7vw, 52px);
  font-weight: 800;
  letter-spacing: 3px;
  line-height: 1.25;
  max-width: 820px;
  margin: 0 auto;
}

/* ---------- Contenido ---------- */
.content {
  flex: 1;
  width: 100%;
  max-width: 1060px;
  margin: 0 auto;
  padding: 28px 16px 46px;
}

/* ---------- Grilla de productos ---------- */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 22px;
}

.product-card {
  background: var(--white);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(30, 80, 120, .12);
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform .18s ease, box-shadow .18s ease;
  text-align: left;
  padding: 0;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(30, 80, 120, .2);
}

.product-card .thumb {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--bg-soft);
  overflow: hidden;
}
.product-card .thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.product-card .thumb video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}
.product-card .video-badge {
  position: absolute;
  left: 10px;
  bottom: 10px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(0, 0, 0, .7);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .8px;
  padding: 4px 9px;
  border-radius: 999px;
}
.product-card .video-badge::before {
  content: "";
  border-style: solid;
  border-width: 5px 0 5px 8px;
  border-color: transparent transparent transparent #fff;
}

.product-card .card-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.product-card .card-name {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: .5px;
  color: var(--ink);
}
.product-card .card-cat {
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--ink-soft);
}
.product-card .card-tag {
  align-self: flex-start;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .5px;
  color: var(--accent);
  background: var(--bg-soft);
  padding: 4px 9px;
  border-radius: 999px;
}
.product-card .card-sizes {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-soft);
}

.empty {
  text-align: center;
  padding: 50px 16px;
  font-size: 17px;
  color: var(--ink-soft);
}

/* ---------- Ficha de producto ---------- */
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 18px;
  padding: 9px 16px;
  border-radius: 999px;
  background: var(--white);
  color: var(--accent);
  font-weight: 700;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(30, 80, 120, .12);
}
.back-btn:hover { background: #f4faff; }

.product-detail {
  max-width: 620px;
  margin: 0 auto;
  background: var(--white);
  border-radius: 16px;
  box-shadow: 0 6px 22px rgba(30, 80, 120, .14);
  padding: 18px 18px 30px;
}

.detail-gallery {
  max-width: 440px;
  margin: 0 auto;
}
.detail-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  background: #10161d;
}
.detail-media {
  width: 100%;
  height: 100%;
}
.detail-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.detail-media video,
.detail-media iframe {
  width: 100%;
  height: 100%;
  display: block;
  border: 0;
  background: #000;
}
.detail-media video { object-fit: contain; }

.gal-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 52px;
  background: rgba(0, 0, 0, .55);
  color: #fff;
  font-size: 34px;
  line-height: 1;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gal-btn:hover { background: rgba(0, 0, 0, .75); }
.gal-btn.prev { left: 8px; }
.gal-btn.next { right: 8px; }

.gal-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}
.gal-dots:empty { display: none; }
.gal-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #b9d3e8;
  padding: 0;
}
.gal-dot.active { background: var(--accent); }

.detail-name {
  margin: 26px 8px 4px;
  font-size: clamp(28px, 7vw, 40px);
  font-weight: 800;
  letter-spacing: 1px;
  color: #3a5068;
}
.detail-cat {
  margin: 0 8px 18px;
  font-size: 13px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.detail-desc {
  margin: 0 8px 16px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.6;
  letter-spacing: .4px;
  color: #33475c;
  white-space: pre-line;
}
.price-box {
  margin: 0 8px 22px;
  border: 1.5px solid #cfe0ef;
  border-radius: 12px;
  padding: 14px 16px;
  background: #f5faff;
}
.price-title {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1.4px;
  color: var(--accent);
}
.price-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.price-list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 17px;
  font-weight: 700;
  color: #33475c;
  border-bottom: 1px dashed #c6d9ea;
  padding-bottom: 8px;
}
.price-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.price-list .price-qty {
  color: var(--accent);
  font-weight: 800;
}

.size-list {
  list-style: none;
  margin: 0 8px;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.size-list li {
  position: relative;
  font-size: 17px;
  letter-spacing: .4px;
  color: #33475c;
  padding-left: 18px;
}
.size-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  transform: translateY(-50%);
}

/* ---------- Tabla de talles ---------- */
.size-card {
  max-width: 520px;
  margin: 0 auto;
  background: #2b2b2b;
  border-radius: 16px;
  padding: 30px 22px 34px;
  box-shadow: 0 8px 24px rgba(20, 40, 60, .25);
}

.size-card-title {
  text-align: center;
  color: #fff;
  font-size: clamp(30px, 8vw, 44px);
  font-weight: 800;
  letter-spacing: .5px;
  line-height: 1.1;
}

.size-card-sub {
  text-align: center;
  color: #dcdcdc;
  font-size: clamp(15px, 4vw, 20px);
  margin: 6px 0 24px;
  font-weight: 400;
}

.size-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: clamp(16px, 4.4vw, 22px);
  color: #f2f2f2;
}
.size-table th,
.size-table td {
  border: 1.5px solid #f2f2f2;
  text-align: center;
  vertical-align: middle;
  padding: 12px 6px;
}
.size-table th {
  font-size: clamp(16px, 4.4vw, 22px);
  font-weight: 800;
  letter-spacing: 1px;
  line-height: 1.25;
  padding: 14px 6px;
}
.size-table .flag {
  display: inline-block;
  margin-top: 6px;
  font-size: 1.15em;
}
.size-table td {
  font-weight: 400;
  letter-spacing: .5px;
}
.size-table td strong {
  font-weight: 800;
  font-size: 1.12em;
}

/* ---------- Pie ---------- */
.footer {
  background: var(--dark);
  color: #9aa7b4;
  text-align: center;
  font-size: 12px;
  letter-spacing: 1.2px;
  padding: 18px 14px 76px;
}

/* ---------- Burbuja de WhatsApp ---------- */
.wa-bubble {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 8px;
  background: #25d366;
  color: #fff;
  text-decoration: none;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: .8px;
  padding: 12px 18px 12px 13px;
  border-radius: 999px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .35);
  transition: background .15s;
}
.wa-bubble:hover { background: #1ebe5b; }
.wa-bubble svg { width: 28px; height: 28px; flex: none; }
@media (max-width: 420px) {
  .wa-bubble { padding: 13px; gap: 0; }
  .wa-bubble span { display: none; }
  .wa-bubble svg { width: 32px; height: 32px; }
}

@media (min-width: 700px) {
  .hero { padding: 80px 24px 84px; }
  .content { padding: 36px 24px 60px; }
}
`;

  const styleTag = document.createElement("style");
  styleTag.textContent = CSS;
  document.head.appendChild(styleTag);

  /* ==========================================================
     2) ESTRUCTURA DE LA PÁGINA
     ========================================================== */
  const app = document.getElementById("app");
  app.innerHTML = `
    <!-- Encabezado -->
    <header class="topbar">
      <button class="icon-btn" id="menuBtn" aria-label="Abrir menú">
        <svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
      </button>
      <a class="brand" href="#" data-cat="inicio">MARANATHA SPORT</a>
      <button class="icon-btn" id="searchBtn" aria-label="Buscar">
        <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16.5 16.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </header>

    <!-- Buscador -->
    <div class="searchbar" id="searchbar" hidden>
      <input type="search" id="searchInput" placeholder="Buscar producto... (ej: niño, niña, dunk, ojota)" autocomplete="off">
      <button class="icon-btn" id="searchClose" aria-label="Cerrar búsqueda">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>

    <!-- Menú lateral -->
    <div class="overlay" id="overlay"></div>
    <nav class="drawer" id="drawer" aria-label="Menú principal">
      <button class="drawer-close" id="drawerClose" aria-label="Cerrar menú">
        <svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <ul class="menu">
        <li><a href="#" data-cat="inicio">Inicio</a></li>
        <li class="has-sub open">
          <button class="sub-toggle" aria-expanded="true">
            <span class="chev">⌃</span> ZAPATILLAS BR
          </button>
          <ul class="submenu">
            <li><a href="#" data-cat="adulto">ADULTO</a></li>
            <li><a href="#" data-cat="ninos">NIÑOS</a></li>
            <li><a href="#" data-cat="tabla">TABLA DE TALLES</a></li>
          </ul>
        </li>
        <li><a href="#" data-cat="ojotas">OJOTAS/SANDALIAS</a></li>
        <li><a href="#" data-cat="remeras">REMERAS</a></li>
        <li><a href="#" data-cat="remeras-sports">REMERAS SPORTS</a></li>
        <li><a href="#" data-cat="shorts">SHORTS</a></li>
        <li><a href="#" data-cat="conjuntos">CONJUNTOS</a></li>
      </ul>
      <p class="drawer-foot">Catálogo MARANATHA SPORT</p>
    </nav>

    <!-- Portada -->
    <section class="hero" id="hero">
      <h1 id="heroTitle">BRASILERAS DE ADULTO</h1>
    </section>

    <!-- Contenido -->
    <main class="content">
      <!-- Catálogo (grilla) -->
      <div id="catalogView">
        <div class="product-grid" id="productGrid"></div>
        <p class="empty" id="emptyMsg" hidden>No se encontraron productos.</p>
      </div>

      <!-- Ficha de producto -->
      <div id="detailView" hidden>
        <button class="back-btn" id="backBtn">← Volver al catálogo</button>
        <article class="product-detail">
          <div class="detail-gallery">
            <div class="detail-frame">
              <div class="detail-media" id="detailMedia"></div>
              <button class="gal-btn prev" id="galPrev" aria-label="Anterior" hidden>&#8249;</button>
              <button class="gal-btn next" id="galNext" aria-label="Siguiente" hidden>&#8250;</button>
            </div>
            <div class="gal-dots" id="galDots"></div>
          </div>
          <h2 class="detail-name" id="detailName"></h2>
          <p class="detail-cat" id="detailCat"></p>
          <p class="detail-desc" id="detailDesc" hidden></p>
          <div class="price-box" id="detailPrices" hidden>
            <p class="price-title">PRECIOS POR CANTIDAD</p>
            <ul class="price-list" id="detailPriceList"></ul>
          </div>
          <ul class="size-list" id="detailSizes"></ul>
        </article>
      </div>

      <!-- Tabla de talles -->
      <div id="sizeTableView" hidden>
        <div class="size-card">
          <h2 class="size-card-title">Tabla de talles</h2>
          <p class="size-card-sub">zapatillas brasileras</p>
          <table class="size-table">
            <thead>
              <tr>
                <th>ARG<br><span class="flag">🇦🇷</span></th>
                <th>BRA<br><span class="flag">🇧🇷</span></th>
                <th>CM</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>35</strong></td><td>34</td><td>23</td></tr>
              <tr><td><strong>36</strong></td><td>35</td><td>24</td></tr>
              <tr><td><strong>37</strong></td><td>36</td><td>24.5</td></tr>
              <tr><td><strong>38</strong></td><td>37</td><td>25</td></tr>
              <tr><td><strong>39</strong></td><td>38</td><td>26</td></tr>
              <tr><td><strong>40</strong></td><td>39</td><td>26.5</td></tr>
              <tr><td><strong>41</strong></td><td>40</td><td>27</td></tr>
              <tr><td><strong>42</strong></td><td>41</td><td>28</td></tr>
              <tr><td><strong>43</strong></td><td>42</td><td>28.5</td></tr>
              <tr><td><strong>44</strong></td><td>43</td><td>29</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <footer class="footer">
      <p>MARANATHA SPORT · Catálogo de productos</p>
    </footer>

    <!-- Burbuja de WhatsApp -->
    <a class="wa-bubble" id="waBubble" href="https://wa.me/5491166695180" target="_blank" rel="noopener" aria-label="Comprar por WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.4-2.3c1.9 1 4 1.6 6.2 1.6h.4c6.6 0 12-5.3 12-11.9C30 8.3 22.6 3 16 3zm0 21.8h-.3c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.4 1.4 1.4-4.2-.3-.4c-1.3-1.8-2-3.9-2-6.1C4.6 8.6 9.7 5 16 5s10.5 4.1 10.5 9.9-4.6 9.9-10.5 9.9zm6-7.4c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/></svg>
      <span>COMPRAR</span>
    </a>
  `;

  /* ==========================================================
     3) FUNCIONAMIENTO
     ========================================================== */
  const $ = (id) => document.getElementById(id);
  const drawer = $("drawer");
  const overlay = $("overlay");
  const hero = $("hero");
  const heroTitle = $("heroTitle");
  const catalogView = $("catalogView");
  const detailView = $("detailView");
  const sizeTableView = $("sizeTableView");
  const productGrid = $("productGrid");
  const emptyMsg = $("emptyMsg");
  const searchbar = $("searchbar");
  const searchInput = $("searchInput");

  let currentCat = "inicio";
  let gallery = { items: [], index: 0 };

  /* ---------- Fondo de la portada (PC y Android) ---------- */
  function applyFondo() {
    const f = window.FONDO || {};
    const esMovil = window.matchMedia("(max-width: 767px)").matches;
    const url = esMovil ? (f.movil || f.pc) : (f.pc || f.movil);
    if (url) {
      hero.classList.add("con-fondo");
      hero.style.setProperty("--fondo", `url("${url}")`);
    } else {
      hero.classList.remove("con-fondo");
      hero.style.removeProperty("--fondo");
    }
  }
  applyFondo();
  window.addEventListener("resize", applyFondo);

  /* ---------- Fotos y videos ---------- */
  function mediaType(item) {
    if (item.type) return item.type; // "image" o "video" si se quiere forzar
    const src = item.src || "";
    if (/youtube\.com|youtu\.be|vimeo\.com/i.test(src)) return "video";
    if (/\.(mp4|webm|ogg|ogv|mov|m4v)(\?|#|$)/i.test(src)) return "video";
    return "image";
  }

  function embedUrl(src) {
    const yt = src.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
    const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
    return src;
  }

  function isEmbed(src) {
    return /youtube\.com|youtu\.be|vimeo\.com/i.test(src);
  }

  function productMedia(p) {
    if (Array.isArray(p.media) && p.media.length) return p.media;
    if (p.img) return [{ src: p.img }];
    return [];
  }

  /* ---------- WhatsApp ---------- */
  function updateWhatsApp(productName) {
    const numero = String(window.WHATSAPP || "5491166695180").replace(/\D/g, "");
    const texto = productName
      ? `Hola MARANATHA SPORT, quiero comprar: ${productName}`
      : "Hola MARANATHA SPORT, quiero hacer una consulta.";
    $("waBubble").href = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }

  /* ---------- Menú lateral ---------- */
  function openDrawer() {
    drawer.classList.add("show");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("show");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  $("menuBtn").addEventListener("click", openDrawer);
  $("drawerClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  document.querySelectorAll(".sub-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const li = btn.parentElement;
      li.classList.toggle("open");
      btn.setAttribute("aria-expanded", li.classList.contains("open") ? "true" : "false");
    });
  });

  /* ---------- Categorías ---------- */
  const CATEGORIES = {
    inicio: { title: "MARANATHA SPORT", filter: null },
    adulto: { title: "BRASILERAS DE ADULTO", filter: "adulto" },
    ninos: { title: "BRASILERAS DE NIÑOS", filter: "ninos" },
    ojotas: { title: "OJOTAS / SANDALIAS", filter: "ojotas" },
    remeras: { title: "REMERAS", filter: "remeras" },
    "remeras-sports": { title: "REMERAS SPORTS", filter: "remeras-sports" },
    shorts: { title: "SHORTS", filter: "shorts" },
    conjuntos: { title: "CONJUNTOS", filter: "conjuntos" }
  };

  function setActiveLink(cat) {
    document.querySelectorAll(".menu a").forEach((a) => {
      a.classList.toggle("active", a.dataset.cat === cat);
    });
  }

  function goTo(cat) {
    currentCat = cat;
    setActiveLink(cat);
    closeDrawer();
    searchbar.hidden = true;
    searchInput.value = "";

    if (cat === "tabla") {
      hero.hidden = true;
      catalogView.hidden = true;
      detailView.hidden = true;
      sizeTableView.hidden = false;
    } else {
      const info = CATEGORIES[cat] || CATEGORIES.inicio;
      hero.hidden = false;
      heroTitle.textContent = info.title;
      sizeTableView.hidden = true;
      detailView.hidden = true;
      catalogView.hidden = false;
      renderCatalog(info.filter, "");
    }
    updateWhatsApp(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      goTo(el.dataset.cat);
    });
  });

  /* ---------- Grilla de productos ---------- */
  function renderCatalog(filter, query) {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const okCat = !filter || p.cat === filter;
      const okQ = !q || (p.name || "").toLowerCase().includes(q) || (p.catLabel || "").toLowerCase().includes(q);
      return okCat && okQ;
    });

    productGrid.innerHTML = "";
    list.forEach((p) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "product-card";

      const first = productMedia(p)[0];
      let thumbHTML = "";
      if (first && mediaType(first) === "video") {
        const src = isEmbed(first.src) ? "" : first.src;
        thumbHTML = `
          ${src ? `<video src="${src}" muted loop playsinline preload="metadata"></video>` : `<img src="" alt="${p.name}">`}
          <span class="video-badge">VIDEO</span>`;
      } else {
        thumbHTML = `<img src="${first ? first.src : ""}" alt="${p.name}" loading="lazy">`;
      }

      const sizeText = (p.sizes || []).map((s) => s.talla).join(" · ");
      card.innerHTML = `
        <div class="thumb">${thumbHTML}</div>
        <div class="card-body">
          <span class="card-name">${p.name}</span>
          <span class="card-cat">${p.catLabel || ""}</span>
          <span class="card-tag">${p.tag || ""}</span>
          ${sizeText ? `<span class="card-sizes">Talles: ${sizeText}</span>` : `<span class="card-sizes">Sin stock</span>`}
        </div>
      `;
      card.addEventListener("click", () => openProduct(p.id));
      productGrid.appendChild(card);
    });

    emptyMsg.hidden = list.length > 0;
  }

  /* ---------- Ficha de producto ---------- */
  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;

    $("detailName").textContent = p.name;
    $("detailCat").textContent = p.catLabel || "";

    const descEl = $("detailDesc");
    if (p.desc) {
      descEl.textContent = p.desc;
      descEl.hidden = false;
    } else {
      descEl.textContent = "";
      descEl.hidden = true;
    }

    const priceBox = $("detailPrices");
    const priceUl = $("detailPriceList");
    priceUl.innerHTML = "";
    if (Array.isArray(p.prices) && p.prices.length) {
      p.prices.forEach((pr) => {
        const li = document.createElement("li");
        const q = document.createElement("span");
        q.className = "price-qty";
        q.textContent = pr.qty || "";
        const v = document.createElement("span");
        v.textContent = pr.price || "";
        li.appendChild(q);
        li.appendChild(v);
        priceUl.appendChild(li);
      });
      priceBox.hidden = false;
    } else {
      priceBox.hidden = true;
    }

    const ul = $("detailSizes");
    ul.innerHTML = "";
    (p.sizes || []).forEach((s) => {
      const li = document.createElement("li");
      li.textContent = `${s.talla} (${s.unidades} ${s.unidades === 1 ? "UNIDAD" : "UNIDADES"})`;
      ul.appendChild(li);
    });
    if (!(p.sizes || []).length) {
      const li = document.createElement("li");
      li.textContent = "Sin stock";
      ul.appendChild(li);
    }

    gallery = { items: productMedia(p), index: 0 };
    renderGallery();

    hero.hidden = true;
    catalogView.hidden = true;
    sizeTableView.hidden = true;
    detailView.hidden = false;
    searchbar.hidden = true;
    updateWhatsApp(p.name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderGallery() {
    const box = $("detailMedia");
    const dots = $("galDots");
    const prev = $("galPrev");
    const next = $("galNext");
    const items = gallery.items;
    const i = gallery.index;
    box.innerHTML = "";
    dots.innerHTML = "";

    prev.hidden = items.length < 2;
    next.hidden = items.length < 2;
    dots.hidden = items.length < 2;

    const item = items[i];
    if (item) {
      const type = mediaType(item);
      if (type === "video" && isEmbed(item.src)) {
        const iframe = document.createElement("iframe");
        iframe.src = embedUrl(item.src);
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.title = "Video del producto";
        box.appendChild(iframe);
      } else if (type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        box.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = $("detailName").textContent;
        box.appendChild(img);
      }
    }

    if (items.length > 1) {
      items.forEach((_, n) => {
        const b = document.createElement("button");
        b.className = "gal-dot" + (n === i ? " active" : "");
        b.setAttribute("aria-label", `Ver elemento ${n + 1}`);
        b.addEventListener("click", () => {
          gallery.index = n;
          renderGallery();
        });
        dots.appendChild(b);
      });
    }
  }

  $("galPrev").addEventListener("click", () => {
    const n = gallery.items.length;
    if (!n) return;
    gallery.index = (gallery.index - 1 + n) % n;
    renderGallery();
  });
  $("galNext").addEventListener("click", () => {
    const n = gallery.items.length;
    if (!n) return;
    gallery.index = (gallery.index + 1) % n;
    renderGallery();
  });

  $("backBtn").addEventListener("click", () => {
    goTo(currentCat);
  });

  /* ---------- Buscador ---------- */
  $("searchBtn").addEventListener("click", () => {
    searchbar.hidden = !searchbar.hidden;
    if (!searchbar.hidden) {
      hero.hidden = false;
      sizeTableView.hidden = true;
      detailView.hidden = true;
      catalogView.hidden = false;
      heroTitle.textContent = "BUSCAR PRODUCTOS";
      updateWhatsApp(null);
      searchInput.focus();
      renderCatalog(null, searchInput.value);
    } else {
      goTo(currentCat);
    }
  });

  $("searchClose").addEventListener("click", () => {
    searchInput.value = "";
    searchbar.hidden = true;
    goTo(currentCat);
  });

  searchInput.addEventListener("input", () => {
    renderCatalog(null, searchInput.value);
  });

  /* ---------- Inicio ---------- */
  goTo("inicio");
})();
