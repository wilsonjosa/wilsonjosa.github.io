# Portafolio de Wilson Josa

Sitio personal hecho con HTML, CSS y JavaScript puro. Responsive, con modo claro/oscuro y filtros de proyectos.

**Demo:** https://wilsonjosa.github.io

## Estructura
```
index.html        Página principal (textos de cada sección)
css/styles.css    Estilos y colores
js/proyectos.js   Lista de proyectos (aquí agregas los nuevos)
js/main.js        Filtros, tema, menú móvil y animaciones
assets/foto.jpg   Foto de perfil
```

## Agregar un proyecto
Abre `js/proyectos.js`, copia un bloque `{ ... }` y cambia título, descripción, tecnologías,
`estado` ("terminado", "en-progreso" o "proximo") y los enlaces `repo` y `demo`.

## Publicar en GitHub Pages
1. En GitHub crea un repositorio público llamado exactamente `wilsonjosa.github.io`.
2. Sube estos archivos (botón "Add file" > "Upload files", o con Git):
   ```
   git init
   git add .
   git commit -m "Primera versión del portafolio"
   git branch -M main
   git remote add origin https://github.com/wilsonjosa/wilsonjosa.github.io.git
   git push -u origin main
   ```
3. En el repositorio: Settings > Pages > Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
4. En un par de minutos queda en https://wilsonjosa.github.io
