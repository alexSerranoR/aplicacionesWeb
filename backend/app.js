// ==========================================================
// app.js - PUNTO DE ENTRADA DEL BACKEND
// ----------------------------------------------------------
// Se ejecuta desde la terminal con Node.js:
//     npm start      (o bien: node app.js)
//
// Qué hace:
//   1. Muestra información del entorno con "process".
//   2. Lee los ficheros JSON de la carpeta data/ con
//      readFile (node:fs/promises) y los convierte con JSON.parse.
//   3. Usa nuestro módulo utils/formatos.js para mostrar
//      por consola los cursos activos.
//
// Todavía NO hay servidor HTTP: eso llega en el siguiente
// microhito (Express y API REST).
// ==========================================================

// Módulos nativos de Node.js (no hace falta instalarlos)
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Módulo propio
import { formatearFecha, nombreDocente } from "./utils/formatos.js";


// ---------- 1. Información del entorno ----------
console.log("=== Centro de formación · Backend con Node.js ===");
console.log("Versión de Node.js:", process.version);
console.log("Carpeta actual:", process.cwd());
console.log("");


// ---------- 2. Leer los datos de los ficheros JSON ----------
try {
    // join construye la ruta: data/cursos.json
    const textoCursos = await readFile(join("data", "cursos.json"), "utf8");
    const textoDocentes = await readFile(join("data", "docentes.json"), "utf8");

    // JSON.parse convierte el texto en arrays de objetos
    const cursos = JSON.parse(textoCursos);
    const docentes = JSON.parse(textoDocentes);


    // ---------- 3. Mostrar los cursos activos ----------
    const activos = cursos.filter((curso) => curso.estado === "Activo");

    console.log("Cursos activos (" + activos.length + " de " + cursos.length + "):");

    activos.forEach((curso) => {
        console.log("- " + curso.nombre);
        console.log("    Docente: " + nombreDocente(docentes, curso.docenteId));
        console.log("    Fechas: " + formatearFecha(curso.inicio) + " - " + formatearFecha(curso.fin));
        console.log("    Plazas libres: " + curso.plazas);
    });

    console.log("");
    console.log("Docentes registrados:", docentes.length);

} catch (error) {
    // Por ejemplo, si falta un fichero o el JSON está mal escrito
    console.log("Error al leer los datos:", error.message);
}
