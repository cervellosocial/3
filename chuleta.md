Qué quieres cambiar	Archivo o carpeta
Textos de la portada	web/index.html
Mensajes de la barra superior deslizante	web/index.html
Nombre de las temporadas y enlaces	web/index.html
Colores, tamaños y estética	web/static/finalpoint-home.css
Resultados y jugadores de la temporada 2026/27	datos/temporada26_27/
Resultados de temporadas anteriores	datos/temporada25_26/ y datos/temporada24_25/
Clasificación general	web/ranking.html
Información de contacto	web/contacto.html
Galería de fotografías	web/finalpoint/galeria.html
Titulo del cabecero: Ese título se define en las plantillas, dentro de `web_templates/`:


- [torneos_grupos.html.jinja](https://github.com/cervellosocial/3/blob/main/web_templates/torneos_grupos.html.jinja): rondas 1–4. Cambia los textos de `<h1>` («TORNEJOS») y `<h2>` («5ª LLIGA SOCIAL MIXTA»).
- [playoffs.html.jinja](https://github.com/cervellosocial/3/blob/main/web_templates/playoffs.html.jinja): título de Playoffs.


Después hay que regenerar las páginas para que el cambio aparezca en la web.
