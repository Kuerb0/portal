// Guarda el portal para que abra aunque no haya red. Red primero (así llegan los cambios); caché si no hay conexión.
// Todas las apps comparten dominio: cada una borra solo las cachés con su prefijo.
// Como es «red primero» y cada respuesta buena se guarda, los cambios llegan solos: no hace falta subir V al publicar.
// Súbela solo para tirar la copia entera (p. ej. si se quita un fichero grande que no debe quedar guardado).
const V = "portal-v5";
const ARCHIVOS = ["./", "index.html", "estilo.css", "portal.js", "tema.js", "fondo.js", "instalar.js", "webs.json", "img/perfil.webp",
                  "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("portal-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;     // lo de otros sitios no se toca
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.status === 200 && r.type === "basic") {      // un 404, un 500 o una redirección no sustituyen a la copia buena
        const copia = r.clone();
        e.waitUntil(caches.open(V).then(c => c.put(e.request, copia)).catch(() => {}));
      }
      return r;
    }).catch(() => caches.match(e.request).then(m => m || (e.request.mode === "navigate" ? caches.match("./") : Response.error())))
  );
});
