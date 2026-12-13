# Final Point · Web de torneos

## Publicación en GitHub Pages

web : https://cervellosocial.github.io/3/

La página de inicio está en **`web/index.html`**. El flujo de GitHub Actions de este repositorio publica el contenido de la carpeta `web/`; por eso no hay que mover `index.html` a la raíz ni cambiar la ruta de publicación.

### Cómo instalar esta versión

1. Descarga el ZIP completo y descomprímelo en tu ordenador.
2. En el repositorio de GitHub, entra en la pestaña **Code**.
3. Sube el contenido descomprimido a la **raíz del repositorio** (deben quedar `README.md`, `generar_web.py`, `.github/`, `datos/` y `web/` al mismo nivel). No subas la carpeta contenedora `torneo_prueba-main` como una carpeta adicional.
4. Confirma los cambios en la rama **`main`**.
5. En **Settings → Pages**, selecciona **GitHub Actions** como método de publicación.
6. En **Actions**, comprueba que termina correctamente el flujo **Deploy static site to GitHub Pages**.
7. Abre la web y fuerza la recarga con `Ctrl + F5`.

El flujo comprueba que `web/index.html` existe antes de publicar y despliega la carpeta `web/`. Si GitHub muestra un error, revisa primero que `web/index.html` esté en esa ruta exacta y que Pages esté configurado para publicar mediante GitHub Actions.

## Estructura

- `web/index.html`: portada de Final Point.
- `web/`: páginas HTML, estilos, imágenes y recursos publicados.
- `datos/`: datos de temporadas y torneos.
- `generar_web.py` y módulos Python: generación de páginas de competición.
- `.github/workflows/pages.yml`: despliegue automático a GitHub Pages.

Los ficheros de datos de las temporadas se conservan; el rediseño de portada no modifica los JSON.
