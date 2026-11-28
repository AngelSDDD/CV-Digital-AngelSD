# Currículum Vitae Web

Sitio web personal de Currículum Vitae (CV) interactivo, estructurado con HTML, CSS y JavaScript.

## Estructura del proyecto

- `CV/cv.html`: Estructura principal del currículum y contenido.
- `CV/styles.css`: Estilos visuales y diseño de la interfaz.
- `CV/cv.js`: Lógica e interactividad del sitio.

## Despliegue en Netlify

Este proyecto está pensado para despliegue estático en **Netlify**:

1. Sube el repositorio a **GitHub**.
2. Conecta el repositorio en **Netlify** (*Add new site* → *Import an existing project*).
3. Configura el **Publish directory** apuntando a `CV` (si dejas los archivos dentro de esa carpeta) y deja el comando de build vacío si es un sitio estático puro.
4. *(Recomendado)* Si deseas que la página principal abra directamente en la raíz del dominio de Netlify, renombra `CV/cv.html` a `CV/index.html`.

## Uso local

Solo abre `CV/cv.html` en tu navegador o utiliza un servidor local (como *Live Server* en VS Code).