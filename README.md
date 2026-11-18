# Centro de formación

Aplicación web para gestionar un centro de formación: cursos, docentes, aulas, alumnos y matrículas.
Práctica obligatoria de Aplicaciones Web (Grado en Ingeniería del Software).

**Autores:** Nico y Alex

## Tecnologías

- HTML5
- CSS3 (Flexbox, Grid y media queries)
- JavaScript
- Node.js (backend)

## Cómo ejecutarla

Abrir `index.html` en el navegador, o usar la extensión Live Server de Visual Studio Code.

## Backend con Node.js

El código del servidor está en la carpeta `backend/`. Hace falta tener instalado Node.js (versión LTS); se comprueba con `node --version`.

```
cd backend
npm install
npm start
```

- `npm install` instala las dependencias indicadas en `package.json` (de momento ninguna) y deja `package-lock.json` actualizado.
- `npm start` ejecuta `node app.js`. También se puede lanzar directamente con `node app.js` o con `npm run dev` (se reinicia solo al guardar cambios).

Hay que ejecutarlo desde dentro de la carpeta `backend/`, porque lee los ficheros de `data/` con rutas relativas. Por ahora muestra por consola la versión de Node.js y los cursos activos leídos de `data/cursos.json` y `data/docentes.json`. Todavía no hay servidor HTTP.

## Estructura del proyecto

```
index.html     Página de inicio
css/           Hoja de estilos común (styles.css)
js/            JavaScript
               - datos.js: arrays de objetos con los datos (cursos, docentes,
                 aulas, usuarios y matrículas)
               - main.js: funciones comunes (buscar, validar, mensajes...)
               - un archivo por página (cursos.js, admin-cursos.js...)
img/           Logo, favicon e imágenes de cursos y docentes
paginas/       Resto de pantallas
               - Públicas: login, registro
               - Alumno: cursos, detalle-curso, docentes, aulas,
                 mis-matriculas, perfil, accesibilidad, cerrar-sesion
               - Administrador: administracion y admin-*.html
backend/       Backend con Node.js
               - package.json: configuración del proyecto y scripts
               - package-lock.json: versiones exactas de las dependencias
               - app.js: punto de entrada (npm start)
               - utils/formatos.js: módulo propio con funciones de ayuda
               - data/: datos en ficheros JSON (cursos y docentes)
```

## Estado

- **Microhito 1:** estructura inicial, página de inicio, menú de navegación, vistas de todas las secciones y diseño responsive.
- **Microhito 2:** datos en arrays y objetos JavaScript, contenido generado con el DOM, eventos (buscadores, filtros, matricularse, cancelar, crear/editar/eliminar en administración, preferencias de accesibilidad) y validación de formularios. Los datos se guardan en memoria: al recargar la página vuelven a su estado inicial.
- **Microhito 3:** backend con Node.js en la carpeta `backend/`: proyecto inicializado con `npm init`, `package.json` con scripts, `package-lock.json`, módulos propios y nativos (`node:fs/promises`, `node:path`, `process`) y lectura de datos desde ficheros JSON. Se ejecuta desde la terminal con `npm start`.

## Usuarios de prueba

- Alumno: `alumno@correo.com` / `alumno123`
- Administrador: `admin@centroformacion.es` / `admin123`
