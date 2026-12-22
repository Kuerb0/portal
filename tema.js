// Aplica el tema elegido antes de pintar la página. Va en un fichero porque la CSP no deja scripts escritos en el HTML.
try {
  const t = localStorage.getItem("tema");
  if (t === "claro" || t === "oscuro") document.documentElement.dataset.tema = t;
} catch (e) { /* sin almacenamiento: tema del sistema */ }
