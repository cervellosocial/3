/* ============================================================
   GALERÍA FINAL POINT · LISTA DE ÁLBUMES
   Este es el único archivo que hay que editar para añadir fotos
   o crear una galería nueva. Va en: static/galeria-data.js

   CÓMO AÑADIR UNA GALERÍA NUEVA (por ejemplo, un torneo nuevo)
   1. Sube las fotos a una carpeta nueva del repositorio, por ejemplo:
        static/img/galeria/americana-2027/
   2. Copia uno de los bloques de abajo, pégalo AL PRINCIPIO de la lista
      (así la galería más reciente sale la primera) y cambia los textos.
   3. En "fotos" escribe los nombres de los archivos que has subido.

   OPCIONES DE CADA GALERÍA
     id          nombre corto, sin espacios ni tildes (sale en el enlace)
     titulo      título que se ve en la tarjeta y en la página
     fecha       texto libre, opcional
     descripcion texto breve, opcional
     carpeta     carpeta donde están las fotos
     portada     foto de la tarjeta, opcional (si no, se usa la primera)
     fotos       lista de fotos. Cada una puede ser:
                   "foto1.jpg"                              (solo el nombre)
                   { src: "foto2.jpg", pie: "Final" }       (con pie de foto)
                   "https://..."                            (foto de otra web)
     enlace      opcional: si lo pones, la tarjeta lleva a ese enlace
                 externo (por ejemplo un álbum de Google Fotos) en lugar
                 de abrir una página de fotos propia.

   Una galería sin fotos sale como "Próximamente".
   ============================================================ */

const ALBUMS = [

  {
    id: "tiebreak-2026",
    titulo: "Americana de tie-breaks 2026",
    fecha: "12 de diciembre de 2026",
    descripcion: "Fase de liga, playoff y entrega de premios en el Club Tennis Cervelló.",
    carpeta: "static/img/galeria/tiebreak-2026",
    fotos: [
      // "foto1.jpg",
       //{ src: "1.jpeg", pie: "Entrega de premios" },
       { src: "2.jpg", pie: "Campeones y finalistas" },
       { src: "3.jpeg", pie: "Esther, campeona del grupo 1" },
      //  { src: "4.jpeg", pie: "Entrega de premios" },
       { src: "5.jpeg", pie: "Joan, finalista del grupo 1" },
        { src: "7.jpeg", pie: "Marc, campeón del grupo 2" },
       { src: "8.jpeg", pie: "Guille, finalista del grupo 2" },
       { src: "6.jpeg", pie: "Dani, campeón del grupo 3" },
       { src: "9.jpeg", pie: "Dani, papá de Pol, recogió el premio por su hijo, que fue finalista del grupo 3" }
    ]
  },

  {
    id: "social-2026-27",
    titulo: "5ª Lliga Social Mixta 2026/27",
    fecha: "Temporada 2026/27",
    descripcion: "Rondas, partidos y ambiente de la liga social.",
    carpeta: "static/img/galeria/social-2026-27",
    fotos: [
      // "foto1.jpg",
        { src: "1.jpeg", pie: "Armand y Fran, en un disputado partido del grupo 6" }
       //{ src: "8.jpeg", pie: "Guille, finalista del grupo 2" },
    ]
  },

  {
    id: "general",
    titulo: "Fotos generales",
    descripcion: "Instalaciones, entrenamientos y momentos del club.",
    fotos: [
      { src: "https://www.clubteniscervello.com/s/cc_images/cache_67418882.jpg?t=1782478313", pie: "Entrega de trofeos. Ganadores de la última jornada del torneo de tenis." },
      { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", pie: "Fase de grupos. Partidos intensos disputados en la pista central." },
      { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600", pie: "Nuestras pistas. Preparadas para acoger la temporada 2026/27." },
      { src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600", pie: "Sesión de calentamiento. Los jugadores se preparan antes del cuadro final." }
    ]
  }

];

/* ============================================================
   NO TOCAR A PARTIR DE AQUÍ (funciones que usan las páginas)
   ============================================================ */
function esAbsoluta(s) { return /^(https?:)?\/\//.test(s) || s.startsWith("/"); }
function rutaFoto(a, s) { return esAbsoluta(s) ? s : (a.carpeta ? a.carpeta.replace(/\/+$/, "") + "/" : "") + s; }
function fotosDe(a) {
  return (a.fotos || [])
    .map(function (f) { return typeof f === "string" ? { src: f, pie: "" } : f; })
    .map(function (f) { return { src: rutaFoto(a, f.src), pie: f.pie || "" }; });
}
function portadaDe(a) {
  if (a.portada) return rutaFoto(a, a.portada);
  var f = fotosDe(a);
  return f.length ? f[0].src : "";
}
