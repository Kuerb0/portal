// Dibuja las tarjetas de webs.json. Para añadir un proyecto basta con añadirlo a ese fichero: docs/webs-json.md explica los campos.
const rejilla = document.getElementById("rejilla");

// Iconos Material de 24x24 (relleno). Un nombre desconocido usa «apps».
const ICONOS = {
  anterior: "M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z",
  siguiente: "M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z",
  cerrar: "M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z",
  ampliar: "M7 14H5v5h5v-2H7zM5 10h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z",
  avion: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  grafico: "M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z",
  euro: "M15 18.5c-2.51 0-4.68-1.42-5.76-3.5H15v-2H8.58c-.05-.33-.08-.66-.08-1s.03-.67.08-1H15V9H9.24C10.32 6.92 12.5 5.5 15 5.5c1.61 0 3.09.59 4.23 1.57L21 5.3C19.41 3.87 17.3 3 15 3c-3.92 0-7.24 2.51-8.48 6H3v2h3.06c-.04.33-.06.66-.06 1s.02.67.06 1H3v2h3.52c1.24 3.49 4.56 6 8.48 6 2.31 0 4.41-.87 6-2.3l-1.78-1.77c-1.13.98-2.6 1.57-4.22 1.57z",
  funciones: "M18 4H6v2l6.5 6L6 18v2h12v-3h-7l5-5-5-5h7z",
  codigo: "M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  apps: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z",
  calendario: "M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z",
  cubiertos: "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z",
  arbol: "M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z",
  tabla: "M10 10.02h5V21h-5zM17 21h3c1.1 0 2-.9 2-2v-9h-5v11zm3-18H5c-1.1 0-2 .9-2 2v3h19V5c0-1.1-.9-2-2-2zM3 19c0 1.1.9 2 2 2h3V10H3v9z",
  apagar: "M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83z",
  nota: "M5 3h14a2 2 0 0 1 2 2v10l-6 6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm9 16.5V15h4.5L14 19.5zM7 8h10v2H7V8zm0 4h6v2H7v-2z",
  descarga: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
  pc: "M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z",
  movil: "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z",
  libro: "M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z",
  video: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
  pausa: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  play: "M8 5v14l11-7z",
  flecha: "M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z",
};

function svg(nombre, tam) {
  return `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" aria-hidden="true"><path fill="currentColor" d="${ICONOS[nombre] || ICONOS.apps}"/></svg>`;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Windows (.exe, .bat, .msi), Android (.apk) o nada (vídeos y demás)
function plataforma(d) {
  const f = d.archivo.toLowerCase().split("?")[0];
  return f.endsWith(".apk") ? "movil" : /\.(exe|bat|msi)$/.test(f) ? "pc" : "";
}
const NOMBRE = { pc: "Windows", movil: "Android" };
const MES = { day: "numeric", month: "long", year: "numeric" };
const peso = b => !b ? "" : b < 1e6 ? `${Math.max(1, Math.round(b / 1e3))} KB` : `${Math.round(b / 1e6)} MB`;
const nombreArchivo = d => d.archivo.split("/").pop();
const versionDe = (w, d) => (nombreArchivo(d).match(/-(\d+\.\d+(?:\.\d+)?)-/) || [])[1] || w.version || "";   // el móvil puede ir por otra versión que el PC
const esBat = w => (w.descargas || []).some(d => /\.bat$/i.test(d.archivo));

// Tema que se está viendo: el elegido con el botón o, si no hay, el del sistema.
const temaOscuro = matchMedia("(prefers-color-scheme: dark)");
const seVeOscuro = () => (document.documentElement.dataset.tema || (temaOscuro.matches ? "oscuro" : "claro")) === "oscuro";
const webp = s => s.replace(/\.jpg$/, ".webp");
// Las capturas con versión oscura («imagenes_oscuro») cambian con el tema; solo se descarga el juego que se ve.
function capturasDelTema() {
  const oscuro = seVeOscuro();
  document.querySelectorAll("img[data-oscuro]").forEach(i => {
    const s = oscuro ? i.dataset.oscuro : i.dataset.claro;
    if (i.getAttribute("src") === s) return;
    i.previousElementSibling.srcset = webp(s);
    i.src = s;
  });
}
temaOscuro.addEventListener("change", capturasDelTema);

function miniatura(w) {
  const fotos = w.imagenes && w.imagenes.length ? w.imagenes : w.imagen ? [w.imagen] : [];
  const img = (claro, k, extra) => {
    const oscuro = (w.imagenes_oscuro || [])[k], s = oscuro && seVeOscuro() ? oscuro : claro;
    return `<picture><source srcset="${esc(webp(s))}" type="image/webp"><img${extra}${oscuro ? ` data-claro="${esc(claro)}" data-oscuro="${esc(oscuro)}"` : ""} src="${esc(s)}" alt="Imagen${fotos.length > 1 ? " " + (k + 1) : ""} de ${esc(w.titulo)}" width="640" height="360" loading="lazy" decoding="async"></picture>`;
  };
  // los comentarios («pies») se apilan en la misma celda: al cambiar de captura la tarjeta no salta de alto
  const pies = (w.pies || []).length ? `<figcaption class="pies">${w.pies.map((p, k) => `<span class="${k ? "" : "on"}">${esc(p)}</span>`).join("")}</figcaption>` : "";
  const boton = (clase, icono, texto, extra = "") => `<button type="button" class="${clase}" aria-label="${texto}"${extra}>${svg(icono, 18)}</button>`;
  if (fotos.length > 1) return `<figure class="galeria"><div class="fotos">${fotos.map((s, k) => img(s, k, ` class="${k ? "" : "on"}"`)).join("")}</div>
      <div class="puntos">${boton("anterior", "anterior", "Imagen anterior")}${fotos.map((_, k) => `<button type="button" data-k="${k}" class="${k ? "" : "on"}" aria-label="Ver imagen ${k + 1}"></button>`).join("")}${boton("siguiente", "siguiente", "Imagen siguiente")}
        <span class="extra">${boton("pausa", "pausa", "Pausar el paso de imágenes", ' aria-pressed="false"')}${boton("ampliar", "ampliar", "Ver la imagen en grande")}</span></div>${pies}</figure>`;
  if (fotos.length) return `<figure><div class="fotos">${img(fotos[0], 0, "")}</div>${pies}</figure>`;
  return `<div class="sin-imagen" aria-hidden="true">${svg(w.icono, 56)}</div>`;
}

// Una línea bajo el resumen: dónde funciona y con quién está hecha.
function insignia(w) {
  const p = ["pc", "movil"].filter(x => (w.descargas || []).some(d => plataforma(d) === x));
  const donde = w.tipo === "web" ? "Web" : w.tipo === "repo" ? "Repositorio" : p.length ? p.map(x => NOMBRE[x]).join(" y ") : "Windows";
  const icono = w.tipo === "web" ? "flecha" : w.tipo === "repo" ? "codigo" : p[0] || "pc";
  return `<span class="estado">${svg(icono, 14)} ${donde}</span>${w.autoria ? `<span class="estado">${esc(w.autoria)}</span>` : ""}`;
}

const enlaceDescarga = (d, clase, html) => `<a class="${clase}" href="${esc(d.archivo)}" download="${esc(nombreArchivo(d))}">${html}</a>`;

// La acción principal: descargar (apps), abrir (webs) o ver en GitHub (repositorios). Sin descarga, se dice con palabras.
function principal(w) {
  const bajar = (w.descargas || []).filter(d => plataforma(d));
  if (bajar.length) return bajar.map(d => enlaceDescarga(d, "boton prin",
    `${svg("descarga", 20)}<span>${bajar.length > 1 ? NOMBRE[plataforma(d)] : "Descargar para " + NOMBRE[plataforma(d)]}<small>${[versionDe(w, d), peso(d.bytes)].filter(Boolean).join(" · ")}</small></span>`)).join("");
  if (w.sin_descarga) return `<p class="sin-descarga">${esc(w.sin_descarga)}</p>`;
  if (!w.url) return "";
  return `<a class="boton prin" href="${esc(w.abrir || w.url)}" target="_blank" rel="noopener">${w.tipo === "repo" || /github\.com/.test(w.url) ? svg("codigo", 18) + "Ver en GitHub" : "Abrir la web " + svg("flecha", 18)}</a>`;
}

function secundarias(w) {
  const b = [];
  if (w.version_web) b.push(`<a class="boton sec" href="${esc(w.version_web)}">${svg("flecha", 16)}Probar en la web</a>`);
  if (w.guia) b.push(`<a class="boton sec" href="${esc(w.guia)}" target="_blank" rel="noopener" aria-label="Guía en PDF de ${esc(w.titulo)}">${svg("libro", 16)}Guía</a>`);
  if (w.flujograma) b.push(`<button type="button" class="boton sec" data-ampliar="${esc(w.flujograma)}" data-titulo="${esc(w.titulo)}" aria-label="Esquema de cómo funciona ${esc(w.titulo)}">${svg("arbol", 16)}Esquema</button>`);
  (w.descargas || []).filter(d => !plataforma(d)).forEach(d => b.push(enlaceDescarga(d, "boton sec", `${svg("video", 16)}${esc(d.texto)}`)));
  return b.join("");
}

// La huella de cada archivo, entera y a la vista. comprobar.py la compara con la que da GitHub para la Release.
function huellas(w) {
  const l = (w.descargas || []).filter(d => d.sha256);
  if (!l.length) return "";
  return `<h4>Huella SHA-256 <a href="#huella">Cómo comprobarla</a></h4><ul>${l.map(d => `<li><span>${esc(nombreArchivo(d))}</span><code>${esc(d.sha256)}</code>
      <button type="button" data-copiar="${esc(d.sha256)}" aria-label="Copiar la huella de ${esc(nombreArchivo(d))}">Copiar</button></li>`).join("")}</ul>`;
}

// Sin descarga no hay huellas: en su sitio van los pasos en pequeño, y cada uno abre su imagen en grande.
function pasos(w) {
  if ((w.pies || []).length < 2 || (w.imagenes || []).length !== w.pies.length) return "";
  return `<h4>Paso a paso</h4><ol>${w.pies.slice(1).map((p, j) => `<li><button type="button" data-ver="${j + 1}"><img src="${esc(webp(w.imagenes[j + 1]))}" alt="" width="80" height="45" loading="lazy" decoding="async"><span>${esc(p)}</span></button></li>`).join("")}</ol>`;
}

// De «novedades» solo sale lo de la última versión; el resto está en las notas de la Release.
function ultimaNovedad(w) {
  const n = (w.novedades || "").split("\n")[0], corte = n.slice(1).search(/\.\s+\p{Lu}[\p{L} ]* \d+\.\d+(\.\d+)?:/u);
  return corte < 0 ? n : n.slice(0, corte + 2);
}

function detalle(w) {
  const rel = (w.descargas || []).map(d => d.archivo.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/releases\/download\/([^/]+)\//)).find(Boolean);
  const parte = (t, s) => s ? `<h4>${t}</h4><p>${esc(s)}</p>` : "";
  return `<details class="detalle"><summary>Más sobre ${esc(w.titulo)}</summary>
      ${w.descripcion.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}
      ${parte("Qué hace con tus datos", w.privacidad)}
      ${parte("Qué necesita", w.requisitos)}
      ${parte("Novedades", ultimaNovedad(w))}
      ${rel ? `<p><a href="https://github.com/${esc(rel[1])}/releases/tag/${esc(rel[2])}" target="_blank" rel="noopener">Ver la descarga en GitHub</a></p>` : ""}
    </details>`;
}

function tarjeta(w) {
  const a = document.createElement("article");
  a.className = "tarjeta";
  a.dataset.id = w.id;
  const icono = w.icono_img ? `<img src="${esc(w.icono_img)}" alt="" width="48" height="48">` : svg(w.icono, 28);
  a.innerHTML = `<div class="titulo"><span class="ico${w.icono_img ? " propio" : ""}" aria-hidden="true">${icono}</span><h3>${esc(w.titulo)}</h3></div>
    <div class="vista">${miniatura(w)}</div>
    <div class="cuerpo">
      <p class="resumen">${esc(w.resumen || "")}</p>
      <div class="insignia">${insignia(w)}</div>
    </div>
    <div class="puedes">${(w.puntos || []).length ? `<h4>Qué puedes hacer</h4><ul>${w.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div>
    <div class="acciones">
      <div class="principales">${principal(w)}</div>
      ${esBat(w) ? `<p class="aviso-bat">Se instala con un archivo .bat. <a href="#instalar-${esc(w.id)}">Qué hace y cómo abrirlo</a></p>` : ""}
      <div class="secundarias">${secundarias(w)}</div>
      ${w.nota_imagen ? `<p class="aviso-bat">${esc(w.nota_imagen)}</p>` : ""}
    </div>
    <div class="huellas">${huellas(w) || pasos(w)}</div>
    ${detalle(w)}`;
  return a;
}

// Galería (portada y pasos): cambia sola cada pocos segundos. Se para con su botón de pausa, al pasar el ratón, con el foco dentro,
// en pantallas táctiles y si el sistema pide menos movimiento.
function mostrar(g, k) {
  const fotos = [...g.querySelectorAll("img")], pts = [...g.querySelectorAll(".puntos [data-k]")], pies = [...g.querySelectorAll(".pies span")];
  g.dataset.i = k = (k + fotos.length) % fotos.length;
  fotos.forEach((f, j) => f.classList.toggle("on", j === k));
  pts.forEach((p, j) => p.classList.toggle("on", j === k));
  pies.forEach((p, j) => p.classList.toggle("on", j === k));
}
function pausar(g, parar) {
  if (parar) g.dataset.pausa = "1"; else delete g.dataset.pausa;
  const b = g.querySelector(".pausa");
  b.setAttribute("aria-pressed", String(parar));
  b.setAttribute("aria-label", parar ? "Seguir pasando imágenes" : "Pausar el paso de imágenes");
  b.innerHTML = svg(parar ? "play" : "pausa", 18);
}
document.addEventListener("click", e => {
  const v = e.target.closest("[data-ver]");
  if (v) { const suya = v.closest(".tarjeta").querySelector(".galeria"); mostrar(suya, +v.dataset.ver); return ampliar(suya); }
  const g = e.target.closest(".galeria");
  if (!g) return;
  const p = e.target.closest(".puntos button"), i = +(g.dataset.i || 0);
  if (!p) { if (e.target.closest(".fotos")) ampliar(g); return; }
  if (p.classList.contains("ampliar")) return ampliar(g);
  if (p.classList.contains("pausa")) return pausar(g, !g.dataset.pausa);
  mostrar(g, p.dataset.k ? +p.dataset.k : p.classList.contains("anterior") ? i - 1 : i + 1);
  pausar(g, true);
});

// Imagen en grande: un <dialog> que enseña la imagen activa de la galería, así que sigue su orden, su comentario y el tema.
const grande = document.createElement("dialog");
let galeriaAbierta = null;
grande.className = "grande";
grande.setAttribute("aria-label", "Imagen en grande");
grande.innerHTML = `<img alt=""><div class="barra"><button type="button" data-paso="-1" aria-label="Imagen anterior">${svg("anterior", 26)}</button><p aria-live="polite"></p>
  <button type="button" data-paso="1" aria-label="Imagen siguiente">${svg("siguiente", 26)}</button><button type="button" data-cerrar aria-label="Cerrar">${svg("cerrar", 24)}</button></div>`;
document.body.append(grande);
function pintarGrande(paso) {
  mostrar(galeriaAbierta, +(galeriaAbierta.dataset.i || 0) + paso);
  const activa = galeriaAbierta.querySelector("img.on"), pie = galeriaAbierta.querySelector(".pies .on"), i = grande.querySelector("img");
  i.src = webp(activa.getAttribute("src"));
  i.alt = activa.alt;
  grande.querySelector("p").textContent = pie ? pie.textContent : "";
}
function ampliar(g) {
  galeriaAbierta = g;
  pausar(g, true);
  pintarGrande(0);
  grande.showModal();
}
grande.addEventListener("click", e => {
  const b = e.target.closest("[data-paso]");
  if (b) pintarGrande(+b.dataset.paso);
  else if (e.target === grande || e.target.closest("[data-cerrar]")) grande.close();
});
grande.addEventListener("keydown", e => {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (paso) { e.preventDefault(); pintarGrande(paso); }
});
document.addEventListener("mouseover", e => { const g = e.target.closest(".galeria"); if (g) g.dataset.sobre = "1"; });
document.addEventListener("mouseout", e => { const g = e.target.closest(".galeria"); if (g && !g.contains(e.relatedTarget)) delete g.dataset.sobre; });
document.addEventListener("focusin", e => { const g = e.target.closest(".galeria"); if (g) g.dataset.foco = "1"; });
document.addEventListener("focusout", e => { const g = e.target.closest(".galeria"); if (g) delete g.dataset.foco; });
if (!matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) {
  setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll(".galeria").forEach(g => { if (!g.dataset.sobre && !g.dataset.pausa && !g.dataset.foco) mostrar(g, +(g.dataset.i || 0) + 1); });
  }, 4500);
}


// Copiar una huella. Si el navegador no deja usar el portapapeles, se selecciona para copiarla a mano.
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copiar]");
  if (!b) return;
  try {
    await navigator.clipboard.writeText(b.dataset.copiar);
    b.textContent = "Copiada";
  } catch (err) {
    getSelection().selectAllChildren(b.previousElementSibling);
    b.textContent = "Seleccionada";
  }
  setTimeout(() => { b.textContent = "Copiar"; }, 2000);
});

// En la portada salen las tarjetas con «destacada», en ese orden. Las demás siguen en webs.json (las usan las apps ya instaladas)
// y aparecen al buscarlas por la dirección: 404.html manda aquí con ?q=…
const normal = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function pintar(webs) {
  const lista = ws => ws.map(w => { const li = document.createElement("li"); li.append(tarjeta(w)); return li; });
  rejilla.replaceChildren(...lista(webs.filter(w => w.destacada).sort((a, b) => a.destacada - b.destacada)));
  const h = new URLSearchParams(location.hash.includes("=") ? location.hash.slice(1) : location.search), q = (h.get("q") || "").trim();
  if (!q) return;
  const palabras = normal(q).split(/\s+/);
  const ver = webs.filter(w => { const t = normal([w.titulo, w.descripcion, w.resumen, ...(w.etiquetas || [])].join(" ")); return palabras.every(p => t.includes(p)); });
  document.getElementById("resultados").hidden = false;
  document.getElementById("resultados-titulo").textContent = ver.length ? `Resultados de «${q}»` : `No hay nada con «${q}»`;
  document.getElementById("resultados-lista").replaceChildren(...lista(ver));
}

// Carga webs.json. Si falla (sin red y sin copia guardada), se dice y se ofrece reintentar.
const sinDatos = document.getElementById("sin-datos");
function cargar() {
  sinDatos.hidden = true;
  fetch("webs.json").then(r => {
    if (!r.ok) throw new Error(r.status);
    const fecha = new Date(r.headers.get("last-modified") || NaN);
    if (!isNaN(fecha)) document.getElementById("actualizado").textContent = `Última actualización: ${fecha.toLocaleDateString("es-ES", MES)}.`;
    return r.json();
  }).then(d => {
    pintar(d);
    rejilla.querySelectorAll("li:nth-child(-n+2) .vista picture:first-child img").forEach(im => { im.loading = "eager"; im.fetchPriority = "high"; });
    const destino = document.getElementById(location.hash.slice(1));      // las tarjetas mueven lo de abajo: se vuelve a ir al ancla
    if (destino) destino.scrollIntoView();
  }).catch(() => { sinDatos.hidden = false; });
}
cargar();
document.getElementById("reintentar").addEventListener("click", cargar);

// Tema: automático (el del sistema), claro u oscuro. Se recuerda lo que se elija; index.html lo aplica antes de pintar.
const raiz = document.documentElement, botonTema = document.getElementById("tema");
const TEMAS = { "": "Auto", claro: "Claro", oscuro: "Oscuro" };
function ponerTema(t) {
  if (t) raiz.dataset.tema = t; else delete raiz.dataset.tema;
  capturasDelTema();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => {          // la barra del navegador del móvil sigue al tema
    m.content = (t ? t === "oscuro" : m.media.includes("dark")) ? "#1d1613" : "#fdf6ee";
  });
  botonTema.querySelector("span:last-child").textContent = TEMAS[t];
}
const guardado = (() => { try { return localStorage.getItem("tema"); } catch (e) { return null; } })();
ponerTema(TEMAS[guardado] ? guardado : "");
botonTema.addEventListener("click", () => {
  const otro = matchMedia("(prefers-color-scheme: dark)").matches ? "claro" : "oscuro";      // de automático se pasa al contrario del que se ve
  const orden = ["", otro, otro === "claro" ? "oscuro" : "claro"];
  const t = orden[(orden.indexOf(raiz.dataset.tema || "") + 1) % 3];
  ponerTema(t);
  try { if (t) localStorage.setItem("tema", t); else localStorage.removeItem("tema"); } catch (e) { /* sin almacenamiento: no pasa nada */ }
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

// ---- esquemas: se abren en un visor con zoom y arrastre
const visor = document.getElementById("visor"), lienzo = document.getElementById("visor-lienzo"), vimg = document.getElementById("visor-img");
let zk = 1, zx = 0, zy = 0, zmin = 1, volver = null;
const colocar = () => { vimg.style.transform = `translate(${zx}px,${zy}px) scale(${zk})`; };
function ajustar() {
  const W = lienzo.clientWidth, H = lienzo.clientHeight, w = vimg.naturalWidth || 1240, h = vimg.naturalHeight || 880;
  vimg.style.width = w + "px"; vimg.style.height = h + "px";
  zk = zmin = Math.min(W / w, H / h) * .98; zx = (W - w * zk) / 2; zy = (H - h * zk) / 2; colocar();
}
function zoom(f, cx = lienzo.clientWidth / 2, cy = lienzo.clientHeight / 2) {
  const n = Math.min(6, Math.max(zmin * .5, zk * f)); f = n / zk;
  zx = cx - (cx - zx) * f; zy = cy - (cy - zy) * f; zk = n; colocar();
}
function abrirVisor(url, titulo, opener) {
  volver = opener;
  document.getElementById("visor-titulo").textContent = "Esquema · " + titulo;
  document.getElementById("visor-abrir").href = url;
  vimg.alt = "Esquema de " + titulo;
  visor.classList.add("on"); document.body.style.overflow = "hidden";
  document.querySelectorAll("body > :not(#visor)").forEach(el => { el.inert = true; });
  if (vimg.getAttribute("src") === url && vimg.complete) ajustar();
  else { vimg.onload = ajustar; vimg.src = url; }
  document.getElementById("visor-cerrar").focus();
}
function cerrarVisor() {
  if (!visor.classList.contains("on")) return;
  visor.classList.remove("on"); document.body.style.overflow = "";
  document.querySelectorAll("body > :not(#visor)").forEach(el => { el.inert = false; });
  if (volver) volver.focus();
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-ampliar]");
  if (a) abrirVisor(a.dataset.ampliar, a.dataset.titulo, a);
});
document.getElementById("visor-cerrar").addEventListener("click", cerrarVisor);
document.getElementById("visor-mas").addEventListener("click", () => zoom(1.25));
document.getElementById("visor-menos").addEventListener("click", () => zoom(.8));
document.getElementById("visor-ajustar").addEventListener("click", ajustar);
addEventListener("keydown", e => { if (e.key === "Escape") cerrarVisor(); });
addEventListener("resize", () => visor.classList.contains("on") && ajustar());
lienzo.addEventListener("wheel", e => { e.preventDefault(); const r = lienzo.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
let arrastre = null;
lienzo.addEventListener("pointerdown", e => { arrastre = { x: e.clientX - zx, y: e.clientY - zy }; lienzo.setPointerCapture(e.pointerId); lienzo.classList.add("arrastra"); });
lienzo.addEventListener("pointermove", e => { if (arrastre) { zx = e.clientX - arrastre.x; zy = e.clientY - arrastre.y; colocar(); } });
lienzo.addEventListener("pointerup", () => { arrastre = null; lienzo.classList.remove("arrastra"); });
