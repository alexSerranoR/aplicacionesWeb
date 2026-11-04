# Centro de formación

Aplicación web para gestionar un centro de formación: cursos, docentes, aulas, alumnos y matrículas.
Práctica obligatoria de Aplicaciones Web (Grado en Ingeniería del Software).

**Autores:** Nico y Alex

## Tecnologías

- HTML5
- CSS3 (Flexbox, Grid y media queries)
- JavaScript

## Cómo ejecutarla

Abrir `index.html` en el navegador, o usar la extensión Live Server de Visual Studio Code.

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
```

## Estado

- **Microhito 1:** estructura inicial, página de inicio, menú de navegación, vistas de todas las secciones y diseño responsive.
- **Microhito 2:** datos en arrays y objetos JavaScript, contenido generado con el DOM, eventos (buscadores, filtros, matricularse, cancelar, crear/editar/eliminar en administración, preferencias de accesibilidad) y validación de formularios. Los datos se guardan en memoria: al recargar la página vuelven a su estado inicial.

## Usuarios de prueba

- Alumno: `alumno@correo.com` / `alumno123`
- Administrador: `admin@centroformacion.es` / `admin123`
