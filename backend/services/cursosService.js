// ==========================================================
// services/cursosService.js - SERVICIO DE CURSOS
// ----------------------------------------------------------
// Coordina la operación: pide los datos al DAO y trata los
// errores. Si MariaDB falla, lo anota en la consola del
// servidor y lanza un error genérico, sin detalles internos
// (ni contraseñas ni mensajes de MariaDB) para el navegador.
// ==========================================================

import * as cursosDAO from "../dao/cursosDAO.js";

export async function listarCursos() {
    try {
        return await cursosDAO.obtenerCursos();
    } catch (error) {
        console.error("Error en MariaDB al obtener los cursos:", error.code || error.message);
        throw new Error("No se han podido obtener los cursos.");
    }
}
