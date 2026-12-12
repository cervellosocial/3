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

   // equipos colores
  {
    id: "sTorneo Nocturno de 12 Horas",
    titulo: "Torneo Nocturno de 12 Horas",
    fecha: "Temporada 2025/26",
    descripcion: "Partidos disputados",
    carpeta: "static/img/galeria/equipos",
    fotos: [
   { src: "1 (1).jpeg", pie: "Armand y Fran, en un disputado partido de la liga por equipos" },
{ src: "1 (2).jpeg", pie: "Un nuevo enfrentamiento entre dos equipos con ganas de sumar puntos" },
//{ src: "1 (3).jpeg", pie: "Intensidad y concentración en otro encuentro de la competición" },
//{ src: "1 (4).jpeg", pie: "Los jugadores defienden los intereses de sus respectivos equipos" },
{ src: "1 (5).jpeg", pie: "Un partido muy igualado dentro de la liga social" },
{ src: "1 (6).jpeg", pie: "Buen ambiente y espíritu competitivo entre los participantes" },
{ src: "1 (7).jpeg", pie: "Cada punto cuenta en esta emocionante competición por equipos" },
{ src: "1 (8).jpeg", pie: "Un nuevo duelo en las pistas del Club Tennis Cervelló" },
//{ src: "1 (9).jpeg", pie: "Los equipos siguen sumando encuentros y experiencias" },
{ src: "1 (10).jpeg", pie: "Competitividad y compañerismo en una nueva jornada de liga" },
//{ src: "1 (11).jpeg", pie: "Un enfrentamiento que mantiene la emoción hasta el último punto" },
{ src: "1 (12).jpeg", pie: "La liga continúa con grandes partidos y mucha deportividad" },
//{ src: "1 (13).jpeg", pie: "Dos equipos frente a frente en busca de la victoria" },
{ src: "1 (14).jpeg", pie: "La emoción de la competición se vive en cada pista" },
//{ src: "1 (15).jpeg", pie: "Un nuevo capítulo de la liga social por equipos" },
{ src: "1 (16).jpeg", pie: "Buen tenis y grandes momentos entre compañeros" },
//{ src: "1 (17).jpeg", pie: "Los participantes siguen demostrando su compromiso con la liga" },
{ src: "1 (18).jpeg", pie: "Un encuentro más en la lucha por la clasificación" },
//{ src: "1 (19).jpeg", pie: "Rivalidad deportiva y buen ambiente en las pistas" },
{ src: "1 (20).jpeg", pie: "Cada equipo aporta su esfuerzo en esta competición" },
{ src: "1 (21).jpeg", pie: "Grandes intercambios en una jornada de tenis por equipos" },
{ src: "1 (22).jpeg", pie: "La liga social reúne a jugadores de diferentes niveles" },
//{ src: "1 (23).jpeg", pie: "Un partido marcado por la intensidad y la deportividad" },
{ src: "1 (24).jpeg", pie: "Los enfrentamientos siguen animando la competición" },
{ src: "1 (25).jpeg", pie: "El trabajo en equipo también se demuestra dentro de la pista" },
{ src: "1 (26).jpeg", pie: "Una nueva jornada de tenis y compañerismo" },
{ src: "1 (27).jpeg", pie: "Los jugadores buscan cada oportunidad para llevarse el partido" },
{ src: "1 (28).jpeg", pie: "La emoción de la liga se mantiene jornada tras jornada" },
{ src: "1 (29).jpeg", pie: "Un duelo más en esta competición entre equipos" },
{ src: "1 (30).jpeg", pie: "Deportividad y esfuerzo en cada enfrentamiento" },
{ src: "1 (31).jpeg", pie: "La competición sigue dejando buenos momentos de tenis" },
{ src: "1 (32).jpeg", pie: "Dos equipos, un objetivo: disfrutar y competir" },
//{ src: "1 (33).jpeg", pie: "Una jornada más de tenis en el Club Tennis Cervelló" },
{ src: "1 (34).jpeg", pie: "Los partidos por equipos mantienen viva la emoción de la liga" },
{ src: "1 (35).jpeg", pie: "Cada encuentro es una nueva oportunidad para sumar" },
{ src: "1 (36).jpeg", pie: "Grandes momentos compartidos dentro y fuera de la pista" },
{ src: "1 (37).jpeg", pie: "La liga social sigue creciendo con nuevos enfrentamientos" },
//{ src: "1 (38).jpeg", pie: "Concentración, esfuerzo y muchas ganas de competir" },
{ src: "1 (39).jpeg", pie: "Un encuentro más en la emocionante competición por equipos" },
{ src: "1 (40).jpeg", pie: "El tenis y el compañerismo, protagonistas de la jornada" },
//{ src: "1 (41).jpeg", pie: "Los equipos luchan cada punto con máxima intensidad" },
{ src: "1 (42).jpeg", pie: "Otra gran jornada de competición en nuestras pistas" },
{ src: "1 (43).jpeg", pie: "El buen ambiente acompaña a cada partido de la liga" },
{ src: "1 (44).jpeg", pie: "Partidos disputados y muchas ganas de seguir mejorando" },
{ src: "1 (45).jpeg", pie: "La clasificación se decide partido a partido" },
{ src: "1 (46).jpeg", pie: "Un nuevo enfrentamiento entre compañeros y rivales deportivos" },
{ src: "1 (47).jpeg", pie: "La liga por equipos nos deja grandes imágenes" },
//{ src: "1 (48).jpeg", pie: "El esfuerzo colectivo también cuenta en la pista" },
//{ src: "1 (49).jpeg", pie: "Una competición para disfrutar del tenis y hacer club" },
{ src: "1 (50).jpeg", pie: "Grandes puntos y mucha intensidad en esta jornada" },
{ src: "1 (51).jpeg", pie: "Los participantes siguen dando lo mejor de sí mismos" },
{ src: "1 (52).jpeg", pie: "La emoción de los enfrentamientos por equipos continúa" },
{ src: "1 (53).jpeg", pie: "Tenis, competición y amistad en una misma jornada" },
//{ src: "1 (54).jpeg", pie: "Cada partido suma en esta aventura deportiva" },
{ src: "1 (55).jpeg", pie: "Una nueva muestra del ambiente de nuestra liga social" },
//{ src: "1 (56).jpeg", pie: "Los equipos siguen protagonizando grandes encuentros" },
{ src: "1 (57).jpeg", pie: "Competición sana y muchas ganas de disfrutar del tenis" },
{ src: "1 (58).jpeg", pie: "La lucha por los puntos continúa en cada enfrentamiento" },
//{ src: "1 (59).jpeg", pie: "Una jornada llena de tenis y buenos momentos" },
{ src: "1 (60).jpeg", pie: "El espíritu de equipo, presente en cada partido" },
//{ src: "1 (61).jpeg", pie: "Nuevos encuentros que hacen crecer nuestra liga" },
{ src: "1 (62).jpeg", pie: "El mejor ambiente deportivo en las pistas del club" },
//{ src: "1 (63).jpeg", pie: "Cada equipo defiende sus opciones hasta el final" },
{ src: "1 (64).jpeg", pie: "Una competición donde todos los partidos cuentan" },
{ src: "1 (65).jpeg", pie: "El tenis nos reúne una vez más alrededor de la pista" },
//{ src: "1 (66).jpeg", pie: "Grandes enfrentamientos y mucho compañerismo" },
//{ src: "1 (67).jpeg", pie: "La liga social continúa ofreciendo momentos inolvidables" },
{ src: "1 (68).jpeg", pie: "Deportividad y emoción en otro partido por equipos" },
{ src: "1 (69).jpeg", pie: "El esfuerzo de cada jugador cuenta para su equipo" },
{ src: "1 (70).jpeg", pie: "Seguimos disfrutando de una liga llena de buenos momentos" },
{ src: "1 (71).jpeg", pie: "El mejor cierre para otra jornada de tenis y compañerismo" },
{ src: "1.png", pie: "Los protagonistas de nuestra liga social por equipos" },
{ src: "col1.png", pie: "Una competición que une a todos los participantes del club" },
{ src: "col2.png", pie: "El espíritu de equipo es el gran protagonista de la liga" },
{ src: "pizza.png", pie: "Porque después del tenis también hay tiempo para compartir buenos momentos" }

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
