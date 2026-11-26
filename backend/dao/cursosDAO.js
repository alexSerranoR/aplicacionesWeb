// ==========================================================
// dao/cursosDAO.js - ACCESO A MARIADB (tabla cursos)
// ----------------------------------------------------------
// Única capa que escribe SQL. Ejecuta la consulta y devuelve
// las filas. No sabe nada de HTTP (ni req ni res).
// ==========================================================

import pool from "../config/db.js";

// Devuelve todos los cursos con el nombre del docente y del aula.
// plazas_libres = plazas ofertadas - matrículas en estado 'activa'.
export async function obtenerCursos() {
    const sql = `
        SELECT c.id_curso, c.nombre, c.descripcion,
               c.fecha_inicio, c.fecha_fin, c.horario,
               c.plazas, c.imagen, c.estado,
               d.nombre AS docente,
               a.nombre AS aula,
               c.plazas - (SELECT COUNT(*) FROM matriculas AS m
                           WHERE m.id_curso = c.id_curso
                             AND m.estado = 'activa') AS plazas_libres
        FROM cursos AS c
        JOIN docentes AS d ON d.id_docente = c.id_docente
        JOIN aulas AS a ON a.id_aula = c.id_aula
        ORDER BY c.id_curso`;

    // query devuelve [filas, columnas]; nos quedamos con las filas
    const [filas] = await pool.query(sql);
    return filas;
}
