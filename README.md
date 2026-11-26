# Centro de formación

Aplicación web para gestionar un centro de formación: cursos, docentes, aulas, alumnos y matrículas.
Práctica obligatoria de Aplicaciones Web (Grado en Ingeniería del Software).

**Autores:** Nico y Alex

## Tecnologías

- HTML5
- CSS3 (Flexbox, Grid y media queries)
- JavaScript
- Node.js con Express (backend)
- MariaDB (base de datos, con XAMPP)

## Cómo ejecutarla

La aplicación necesita **MariaDB** (con XAMPP) y **Node.js** (versión LTS, se comprueba con `node --version`). El servidor Express sirve tanto las páginas como la API, así que se abre desde `http://localhost:3000` (no con Live Server ni abriendo el HTML con doble clic, porque entonces no existe `/api/cursos`).

### 1. MariaDB con XAMPP

1. Instalar XAMPP desde https://www.apachefriends.org (basta con los componentes MySQL y phpMyAdmin).
2. Abrir el XAMPP Control Panel y pulsar **Start** en **Apache** y en **MySQL** (XAMPP llama "MySQL" a MariaDB). Por defecto el usuario es `root` sin contraseña y el puerto es el 3306.
3. Entrar en http://localhost/phpmyadmin, pestaña **Importar**, y cargar `backend/sql/aw_practica.sql` (esquema oficial: crea la base `aw_practica` con sus cinco tablas).
4. Importar después `backend/sql/datos_prueba.sql`, que añade docentes, aulas y cursos de prueba (el script oficial no trae datos).

### 2. Servidor Express

```
cd backend
npm install
copy .env.example .env      (en Mac/Linux: cp .env.example .env)
npm start
```

- `npm install` instala las dependencias de `package.json`: `express`, `mysql2` y `dotenv`.
- El archivo `.env` guarda los datos de conexión (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `PORT`). Con XAMPP por defecto no hay que cambiar nada. No se sube a GitHub (está en `.gitignore`); `.env.example` es la plantilla.
- `npm start` ejecuta `node app.js`. `npm run dev` hace lo mismo y se reinicia al guardar cambios.

Después abrir:

- Catálogo: http://localhost:3000/paginas/cursos.html
- API: http://localhost:3000/api/cursos (devuelve los cursos de MariaDB en JSON)

### API REST

| Método y ruta | Respuesta |
|---|---|
| `GET /api/cursos` | 200 con el array de cursos (incluye docente, aula y plazas libres) |
| Si MariaDB no responde | 500 con `{ "error": "No se han podido obtener los cursos." }` |
| Cualquier otra ruta de `/api` | 404 con `{ "error": "Ruta no encontrada." }` |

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
backend/       Servidor Node.js + Express conectado a MariaDB
               - app.js: crea el servidor, sirve el frontend y monta las rutas
               - routes/cursosRouter.js: recibe GET /api/cursos y responde
               - services/cursosService.js: coordina y trata los errores
               - dao/cursosDAO.js: consulta SQL a MariaDB
               - config/db.js: pool de conexiones (mysql2) con los datos de .env
               - sql/aw_practica.sql: esquema oficial (sin modificar)
               - sql/datos_prueba.sql: INSERT de docentes, aulas y cursos
               - .env.example: plantilla de configuración
```

## Estado

- **Microhito 1:** estructura inicial, página de inicio, menú de navegación, vistas de todas las secciones y diseño responsive.
- **Microhito 2:** datos en arrays y objetos JavaScript, contenido generado con el DOM, eventos (buscadores, filtros, matricularse, cancelar, crear/editar/eliminar en administración, preferencias de accesibilidad) y validación de formularios. Los datos se guardan en memoria: al recargar la página vuelven a su estado inicial.
- **Microhito 3:** servidor Node.js con Express conectado a MariaDB (base oficial `aw_practica`). El endpoint `GET /api/cursos` consulta los cursos con un `JOIN` a docentes y aulas y los devuelve en JSON. La página de cursos los pide con `fetch`, los pinta con el DOM y muestra un mensaje si la API no responde. El resto de páginas siguen usando los datos de `js/datos.js` hasta la práctica final (CRUD y autenticación).

## Usuarios de prueba

- Alumno: `alumno@correo.com` / `alumno123`
- Administrador: `admin@centroformacion.es` / `admin123`
