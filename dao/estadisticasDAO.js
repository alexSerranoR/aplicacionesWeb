import pool from "../config/db.js";

export async function totales() {
    const sql = `SELECT
        (SELECT COUNT(*) FROM usuarios WHERE rol = 'alumno') AS alumnos,
        (SELECT COUNT(*) FROM cursos) AS cursos,
        (SELECT COUNT(*) FROM docentes) AS docentes,
        (SELECT COUNT(*) FROM aulas) AS aulas,
        (SELECT COUNT(*) FROM matriculas WHERE estado = 'activa') AS matriculas`;
    const [filas] = await pool.query(sql);
    return filas[0];
}

export async function cursosMasMatriculados() {
    const sql = `SELECT c.nombre, c.plazas, COUNT(m.id_matricula) AS matriculados
        FROM cursos AS c
        LEFT JOIN matriculas AS m ON m.id_curso = c.id_curso AND m.estado = 'activa'
        GROUP BY c.id_curso
        ORDER BY matriculados DESC, c.nombre
        LIMIT 5`;
    const [filas] = await pool.query(sql);
    return filas;
}

export async function ocupacionAulas() {
    const sql = `SELECT a.nombre, a.capacidad, COUNT(DISTINCT c.id_curso) AS cursos, COUNT(m.id_matricula) AS alumnos
        FROM aulas AS a
        LEFT JOIN cursos AS c ON c.id_aula = a.id_aula AND c.estado = 'activo'
        LEFT JOIN matriculas AS m ON m.id_curso = c.id_curso AND m.estado = 'activa'
        WHERE a.estado = 'activa'
        GROUP BY a.id_aula
        ORDER BY a.nombre`;
    const [filas] = await pool.query(sql);
    return filas;
}
