# Web de SKU Snap

Web estática. Abre `index.html` para la presentación y `privacy.html` para la política. El selector funciona con los parámetros `?lang=en`, `?lang=es` y `?lang=pt-BR`. El logo y las fuentes se sirven desde `assets/`. La licencia de Inter está en esa carpeta.

## GitHub Pages

1. Usa un repositorio separado para esta web y carga el contenido de `skusnap-web/` en su raíz. Incluye el archivo oculto `.nojekyll`.
2. En **Settings → Pages**, elige **Deploy from a branch** y selecciona la rama que contiene el sitio y **/(root)**.
3. Una vez publicado manualmente, abre ambas páginas desde la URL de Pages y prueba los tres idiomas.

La web utiliza rutas relativas para funcionar bajo la ruta de un proyecto de GitHub Pages. [Guía de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
